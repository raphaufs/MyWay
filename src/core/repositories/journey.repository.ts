import { ApiError, apiRequest, getCollection, getResource } from "@/core/firebase/firebase.firestore";
import type {
  EtapaJornadaDocument,
  EtapaPacienteDocument,
  JornadaDocument,
  JornadaPacienteDocument,
} from "@/core/types";

export const getJourneys = () =>
  getCollection<JornadaDocument>("jornada");

export const getJourneySteps = () =>
  getCollection<EtapaJornadaDocument>("etapas-jornada");

export const getPatientSteps = () =>
  getCollection<EtapaPacienteDocument>("etapas-paciente");

export async function getPatientJourney(patientId: string) {
  try {
    return await getResource<JornadaPacienteDocument>(
      `paciente/${encodeURIComponent(patientId)}/etapas`,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export const createPatientStep = (
  step: Pick<EtapaPacienteDocument, "etapaJornadaID" | "pacienteID" | "observacoes" | "status" | "dataInicio"> &
    Partial<Pick<EtapaPacienteDocument, "dataFim" | "fotoUrl" | "anexos">>,
) => apiRequest<EtapaPacienteDocument>("etapas-paciente", "POST", step);

export const updatePatientStep = (
  id: string,
  changes: Partial<
    Pick<
      EtapaPacienteDocument,
      "observacoes" | "status" | "dataInicio" | "dataFim" | "fotoUrl" | "anexos"
    >
  >,
) => apiRequest<EtapaPacienteDocument>(`etapas-paciente/${id}`, "PUT", changes);
