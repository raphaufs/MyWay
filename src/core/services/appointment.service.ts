import type { Appointment } from "@/core/types";

class AppointmentService {
  private readonly appointments: Appointment[] = [
    {
      id: "1",
      patientId: "4",
      scheduledAt: "2026-04-29T08:30:00",
      procedure: "Extração de Siso",
    },
    {
      id: "2",
      patientId: "5",
      scheduledAt: "2026-04-29T10:30:00",
      procedure: "Extração de Siso",
    },
    {
      id: "3",
      patientId: "6",
      scheduledAt: "2026-04-29T11:30:00",
      procedure: "Revisão",
    },
    {
      id: "4",
      patientId: "7",
      scheduledAt: "2026-04-29T14:00:00",
      procedure: "Consulta",
    },
    {
      id: "5",
      patientId: "8",
      scheduledAt: "2026-04-29T15:30:00",
      procedure: "Consulta",
    },
  ];

  getAll(): Appointment[] {
    return [...this.appointments];
  }

  getByDate(date: string): Appointment[] {
    return this.appointments.filter((appointment) =>
      appointment.scheduledAt.startsWith(date),
    );
  }
}

export default new AppointmentService();
