import { getAppointments } from "@/core/repositories/appointment.repository";
import { getJourneys, getPatientJourney } from "@/core/repositories/journey.repository";
import { getPatients } from "@/core/repositories/patient.repository";
import { getUsers } from "@/core/repositories/user.repository";
import type {
  Appointment,
  EtapaPacienteConsolidadaDocument,
  JourneyStage,
  JourneyStep,
  JornadaPacienteDocument,
  PatientJourney,
} from "@/core/types";

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const appointmentMatchesStep = (appointmentProcedure: string, stepTitle: string) => {
  const procedure = normalize(appointmentProcedure ?? "");
  const title = normalize(stepTitle ?? "");

  if (!procedure || !title) return false;

  if (procedure === title) return true;

  if (procedure.includes("avaliacao") && title.includes("avaliacao")) return true;
  if (procedure.includes("avaliacao") && title.includes("avali")) return true;
  if (title.includes("avaliacao") && procedure.includes("avali")) return true;

  return false;
};

const stageFromStep = (
  step: EtapaPacienteConsolidadaDocument,
  index: number,
  total: number,
): JourneyStage => {
  const text = normalize(`${step.titulo ?? ""} ${step.descricao ?? ""}`);
  if (text.includes("retorno") || text.includes("revisao")) return "return";
  if (text.includes("cirurg") || text.includes("procedimento")) return "surgery";
  if (text.includes("avali") || index === 0) return "evaluation";
  return index === total - 1 ? "return" : "surgery";
};

const mapStepStatus = (status?: string | null) => {
  const rawStatus = normalize(status ?? "");

  if (rawStatus === "concluida" || rawStatus === "concluido") return "completed";
  if (rawStatus === "ativa" || rawStatus === "ativo" || rawStatus === "em_andamento") return "current";
  if (rawStatus === "abandonada" || rawStatus === "abandonado") return "abandoned";
  if (rawStatus === "pendente") return "pending";
  return "pending";
};

const mapStep = (
  document: EtapaPacienteConsolidadaDocument,
  index: number,
  total: number,
  patientId: string,
  appointments: Appointment[],
): JourneyStep => {
  const status = mapStepStatus(document.status);
  const title = (document.titulo ?? "").trim();
  const scheduledDate = appointments
    .filter(
      (appointment) =>
        appointment.patientId === patientId &&
        appointmentMatchesStep(appointment.procedure, title) &&
        /^\d{4}-\d{2}-\d{2}T/.test(appointment.scheduledAt),
    )
    .map(({ scheduledAt }) => scheduledAt.slice(0, 10))[0];

  const attachedDocuments = [
    ...(document.fotoUrl ? [{ uri: document.fotoUrl, name: "foto", type: "image/jpeg", isImage: true }] : []),
    ...(document.anexos ?? []).map((attachment) => ({
      uri: attachment.url,
      name: attachment.nome ?? "arquivo",
      type: attachment.tipo ?? "application/octet-stream",
      isImage: (attachment.tipo ?? "").startsWith("image/"),
    })),
  ];

  return {
    id: document.etapaPacienteID ?? document.etapaJornadaID,
    definitionId: document.etapaJornadaID,
    executionId: document.etapaPacienteID ?? undefined,
    stage: stageFromStep(document, index, total),
    title,
    description: document.descricao ?? "",
    status,
    date: document.dataInicio?.slice(0, 10) ?? scheduledDate,
    notes: document.observacoes ?? undefined,
    attachments: attachedDocuments,
  };
};

const mapJourney = (
  document: JornadaPacienteDocument,
  appointments: Appointment[],
): PatientJourney | null => {
  const activeDocuments = document.etapas
    .filter(({ ativo }) => ativo)
    .sort((a, b) => a.ordem - b.ordem);
  if (!activeDocuments.length) return null;

  const steps = activeDocuments.map((step, index) =>
    mapStep(step, index, activeDocuments.length, document.pacienteID, appointments),
  );
  const abandoned = steps.some(({ status }) => status === "abandoned");
  const current = steps.find(({ status }) => status === "current")
    ?? steps.find(({ status }) => status === "pending")
    ?? steps.at(-1)!;
  const completed = !abandoned && steps.every(({ status }) => status === "completed");

  return {
    patientId: document.pacienteID,
    currentStage: abandoned ? "abandoned" : current.stage,
    steps,
    completedAt: completed
      ? activeDocuments.map(({ dataFim }) => dataFim).filter(Boolean).sort().at(-1) ?? undefined
      : undefined,
  };
};

export async function loadRemoteData() {
  const [patients, appointments, journeyDocuments, users] = await Promise.all([
    getPatients(),
    getAppointments(),
    getJourneys(),
    getUsers(),
  ]);
  const timelineDocuments = await Promise.all(
    patients.map(({ id }) => getPatientJourney(id)),
  );
  const journeys = timelineDocuments.flatMap((document) => {
    if (!document) return [];
    const journey = mapJourney(document, appointments);
    return journey ? [journey] : [];
  });

  return { patients, appointments, journeys, journeyDocuments, users };
}

export type RemoteData = Awaited<ReturnType<typeof loadRemoteData>>;
