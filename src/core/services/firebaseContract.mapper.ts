import type {
  AgendamentoDocument,
  Appointment,
  PacienteDocument,
  Patient,
} from "@/core/types";

/** Accepts both a plain document id and the collection/id format in the API. */
export const documentId = (reference: string | null | undefined): string => {
  if (!reference) return "";
  const parts = reference.split("/").filter(Boolean);
  return parts.at(-1) ?? reference;
};

export const mapPacienteDocument = (document: PacienteDocument): Patient => ({
  id: document.id,
  name: document.nome ?? "",
  cpf: document.cpf ?? "",
  phone: document.telefone?.replace(/\D/g, "") ?? "",
  email: document.email?.trim() || undefined,
  emailNotificationsOptIn: document.emailNotificationsOptIn ?? false,
  birthDate: document.dataNascimento?.slice(0, 10),
  avatar: document.fotoUrl ? { uri: document.fotoUrl } : undefined,
  journeyId: document.jornadaID ? documentId(document.jornadaID) : undefined,
  status: document.status ?? undefined,
  registeredAt: document.dataRegistro ?? undefined,
  updatedAt: document.dataAlteracao ?? undefined,
  address: document.endereco ?? undefined,
  addressNumber: document.numero ?? undefined,
  zipCode: document.cep?.replace(/\D/g, "") || undefined,
  state: document.estado ?? undefined,
  city: document.cidade ?? undefined,
});

export const mapAgendamentoDocument = (
  document: AgendamentoDocument,
): Appointment => ({
  id: document.id,
  patientId: documentId(document.pacienteID),
  professionalId: documentId(document.profissionalID),
  scheduledAt: document.dataHora ?? "",
  procedure: document.tipo ?? "",
  status: document.status ?? undefined,
  notes: document.observacoes ?? undefined,
  registeredAt: document.dataRegistro ?? undefined,
  updatedAt: document.dataAlteracao ?? undefined,
});
