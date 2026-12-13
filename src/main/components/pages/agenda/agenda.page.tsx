import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { styles } from "./agenda.styles";
import type { Appointment } from "@/core/types";
import { useRemoteData } from "@/core/context/remoteData.context";
import { auth } from "@/core/firebase/firebase.auth";
import {
  createAppointment,
  deleteAppointment,
  updateAppointment,
} from "@/core/repositories/appointment.repository";
import type { AppStackParamList } from "@/main/routes/types";
import {
  AppointmentList,
  AppointmentCreationModal,
  AppPageHeader,
  WeekCalendar,
} from "@/main/components/organisms";
import { AppTab } from "@/main/components/templates";

type AgendaNavigation = NativeStackNavigationProp<
  AppStackParamList,
  "Agenda"
>;

const toLocalDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const hasScheduledTime = (scheduledAt: string) =>
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(scheduledAt);

const toBackendDateTime = (date: Date) => {
  const pad = (value: number) => String(value).padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${year}-${month}-${day}T${hours}:${minutes}:00`;
};

const toBackendText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

const toAppointmentType = (stepTitle?: string, journeyName?: string) => {
  const rawValue = (stepTitle ?? journeyName ?? "avaliacao").trim();
  const normalized = toBackendText(rawValue);

  if (normalized.includes("avaliacao")) {
    return "avaliacao";
  }

  return normalized || "avaliacao";
};

export default function Agenda() {
  const navigation = useNavigation<AgendaNavigation>();
  const [selectedDate, setSelectedDate] = useState(() => toLocalDateKey(new Date()));
  const [isCreationModalVisible, setIsCreationModalVisible] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const {
    appointments: allAppointments,
    journeyDocuments,
    journeys,
    patients,
    reload,
    users,
  } = useRemoteData();
  const displayableAppointments = allAppointments.filter(({ scheduledAt }) =>
    hasScheduledTime(scheduledAt),
  );
  const appointments = displayableAppointments
    .filter(({ scheduledAt }) => scheduledAt.startsWith(selectedDate))
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  const appointmentDates = displayableAppointments.map(({ scheduledAt }) =>
    scheduledAt.slice(0, 10),
  );

  const openPatient = (appointment: Appointment) => {
    navigation.navigate("Paciente", {
      patientId: appointment.patientId,
    });
  };

  const openEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setIsCreationModalVisible(true);
  };

  const closeAppointmentModal = () => {
    setEditingAppointment(null);
    setIsCreationModalVisible(false);
  };

  const deleteSelectedAppointment = async (appointmentId: string) => {
    setIsCreating(true);
    try {
      await deleteAppointment(appointmentId);
      await reload();
      closeAppointmentModal();
      Alert.alert("Agendamento excluído", "O agendamento foi removido da agenda.");
    } catch (error) {
      Alert.alert(
        "Não foi possível excluir o agendamento",
        error instanceof Error ? error.message : "Tente novamente.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  const submitAppointment = async ({
    appointmentId,
    dateTime,
    journey,
    patient,
    step,
  }: {
    appointmentId?: string;
    dateTime: Date;
    journey: (typeof journeyDocuments)[number];
    patient: (typeof patients)[number];
    step?: (typeof journeys)[number]["steps"][number];
  }) => {
    const signedInEmail = auth.currentUser?.email?.trim().toLocaleLowerCase("pt-BR");
    const professional = users.find(
      ({ email }) => email?.trim().toLocaleLowerCase("pt-BR") === signedInEmail,
    ) ?? users.find(({ ativo, funcao }) => ativo && funcao === "medico");

    if (!professional) {
      Alert.alert(
        "Profissional não encontrado",
        "Não foi possível identificar o profissional responsável pelo agendamento.",
      );
      return;
    }

    const payload = {
      pacienteID: patient.id,
      profissionalID: professional.id,
      dataHora: toBackendDateTime(dateTime),
      status: "agendado" as const,
      tipo: toAppointmentType(step?.title, journey.nome),
      observacoes: step
        ? `Agendamento para a etapa: ${step.title}`
        : `Agendamento para a jornada: ${journey.nome}`,
    };

    setIsCreating(true);
    try {
      if (appointmentId) {
        await updateAppointment(appointmentId, payload);
        Alert.alert("Agendamento atualizado", "As alterações do agendamento foram salvas.");
      } else {
        await createAppointment(payload);
        Alert.alert("Agendamento criado", "O novo atendimento foi adicionado à agenda.");
      }
      await reload();
      setSelectedDate(toLocalDateKey(dateTime));
      closeAppointmentModal();
    } catch (error) {
      Alert.alert(
        appointmentId ? "Não foi possível atualizar o agendamento" : "Não foi possível criar o agendamento",
        error instanceof Error ? error.message : "Tente novamente.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <AppTab>
      <View style={styles.container}>
        <AppPageHeader title="Agenda" />

        <WeekCalendar
          selectedDate={selectedDate}
          appointmentDates={appointmentDates}
          onDateChange={setSelectedDate}
        />

        <View style={styles.appointmentList}>
          <AppointmentList
            appointments={appointments}
            patients={patients}
            onAppointmentEdit={openEditAppointment}
            onAppointmentPress={openPatient}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => setIsCreationModalVisible(true)}
          style={styles.addButton}
        >
          <Ionicons color="#FFFFFF" name="add-circle-outline" size={24} />
          <Text style={styles.addButtonText}>Adicionar novo agendamento</Text>
        </Pressable>
      </View>

      <AppointmentCreationModal
        appointmentToEdit={editingAppointment}
        journeys={journeyDocuments.filter(({ ativo }) => ativo)}
        loading={isCreating}
        mode={editingAppointment ? "edit" : "create"}
        onClose={() => !isCreating && closeAppointmentModal()}
        onDelete={deleteSelectedAppointment}
        onSubmit={submitAppointment}
        patients={patients.filter(({ status }) => status !== "inativo")}
        patientJourneys={journeys}
        visible={isCreationModalVisible}
      />
    </AppTab>
  );
}
