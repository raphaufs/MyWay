import { apiRequest, getCollection } from "@/core/firebase/firebase.firestore";
import { mapAgendamentoDocument } from "@/core/services/firebaseContract.mapper";
import type { AgendamentoDocument, Appointment, AppointmentStatus } from "@/core/types";

export async function getAppointments(): Promise<Appointment[]> {
  const documents = await getCollection<AgendamentoDocument>("agendamentos");
  return documents.map(mapAgendamentoDocument);
}

export type CreateAppointmentInput = {
  dataHora: string;
  observacoes: string;
  pacienteID: string;
  profissionalID: string;
  status: AppointmentStatus;
  tipo: string;
};

export const createAppointment = (appointment: CreateAppointmentInput) =>
  apiRequest<{ id: string }>("agendamentos", "POST", appointment);

export const updateAppointment = (
  id: string,
  appointment: Partial<CreateAppointmentInput>,
) => apiRequest<{ id: string }>(`agendamentos/${id}`, "PUT", appointment);

export const deleteAppointment = (id: string) =>
  apiRequest<{ id: string }>(`agendamentos/${id}`, "DELETE");
