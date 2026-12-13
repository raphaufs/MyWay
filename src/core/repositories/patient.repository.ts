import { apiRequest, getCollection } from "@/core/firebase/firebase.firestore";
import { mapPacienteDocument } from "@/core/services/firebaseContract.mapper";
import type { PacienteDocument, Patient } from "@/core/types";

export async function getPatients(): Promise<Patient[]> {
  const documents = await getCollection<PacienteDocument>("paciente");
  return documents.map(mapPacienteDocument);
}

export type CreatePatientInput = Omit<
  PacienteDocument,
  "id" | "dataRegistro" | "dataAlteracao" | "fotoUrl" | "status"
> & { fotoUrl?: string | null };

export const createPatient = (patient: CreatePatientInput) =>
  apiRequest<{ id: string }>("paciente", "POST", patient);

export const updatePatient = (patientId: string, patient: Partial<CreatePatientInput>) =>
  apiRequest<{ id: string }>(`paciente/${encodeURIComponent(patientId)}`, "PUT", patient);
