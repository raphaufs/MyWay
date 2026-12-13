export type AppointmentStatus =
  | "agendado"
  | "confirmado"
  | "realizado"
  | "cancelado"
  | "faltou";

export type Appointment = {
  id: string;
  patientId: string;
  scheduledAt: string;
  procedure: string;
  professionalId?: string;
  status?: AppointmentStatus | string;
  notes?: string;
  registeredAt?: string;
  updatedAt?: string;
};
