import type { Patient } from "@/core/types";

class PatientService {
  private readonly patients: Patient[] = [
    {
      id: "1",
      name: "Ana Carolina Souza",
      cpf: "12345678901",
      phone: "11987654321",
      email: "ana.souza@example.com",
      birthDate: "1990-04-12",
    },
    {
      id: "2",
      name: "Bruno Oliveira Lima",
      cpf: "98765432100",
      phone: "11976543210",
      birthDate: "1985-09-23",
    },
    {
      id: "3",
      name: "Camila Ferreira Santos",
      cpf: "45678912300",
      phone: "11965432109",
      email: "camila.santos@example.com",
      birthDate: "1997-01-05",
    },
    {
      id: "4",
      name: "Lucas Almeida",
      cpf: "12345678910",
      phone: "79999153564",
      email: "lucas.almeida@gmail.com",
      birthDate: "1996-05-15",
      avatar: require("../../assets/patients/raw-6.jpeg"),
    },
    {
      id: "5",
      name: "Mariana Santos",
      cpf: "74185296300",
      phone: "79981563212",
      birthDate: "1988-11-02",
      avatar: require("../../assets/patients/raw-3.png"),
    },
    {
      id: "6",
      name: "Rafael Costa",
      cpf: "85296374100",
      phone: "79991486432",
      birthDate: "1995-03-27",
      avatar: require("../../assets/patients/raw-1.jpeg"),
    },
    {
      id: "7",
      name: "Juliana Oliveira",
      cpf: "15935748600",
      phone: "71998128077",
      birthDate: "1991-06-14",
      avatar: require("../../assets/patients/raw-5.jpeg"),
    },
    {
      id: "8",
      name: "Gabriel Martins",
      cpf: "95175348600",
      phone: "79984050063",
      birthDate: "1987-12-09",
      avatar: require("../../assets/patients/raw-7.jpeg"),
    },
    {
      id: "9",
      name: "Carla Menezes",
      cpf: "35715948600",
      phone: "79999085253",
      birthDate: "1993-08-21",
      avatar: require("../../assets/patients/carla-menezes.jpeg"),
    },
  ];

  getAll(): Patient[] {
    return [...this.patients];
  }

  getById(id: string): Patient | undefined {
    return this.patients.find((patient) => patient.id === id);
  }

  create(patient: Omit<Patient, "id">): Patient {
    const nextId = String(
      Math.max(0, ...this.patients.map(({ id }) => Number(id) || 0)) + 1,
    );
    const createdPatient = { ...patient, id: nextId };

    this.patients.push(createdPatient);
    return createdPatient;
  }
}

export default new PatientService();
