import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import type {
  Appointment,
  JornadaDocument,
  JourneyStep,
  Patient,
  PatientJourney,
} from "@/core/types";
import { styles } from "./appointmentCreationModal.styles";

type AppointmentCreationModalProps = {
  appointmentToEdit?: Appointment | null;
  journeys: JornadaDocument[];
  loading: boolean;
  mode?: "create" | "edit";
  onDelete?: (appointmentId: string) => Promise<void> | void;
  patients: Patient[];
  patientJourneys: PatientJourney[];
  onClose: () => void;
  onSubmit: (input: {
    appointmentId?: string;
    dateTime: Date;
    journey: JornadaDocument;
    patient: Patient;
    step?: JourneyStep;
  }) => Promise<void>;
  visible: boolean;
};

const normalizeText = (value?: string | null) =>
  value
    ?.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleLowerCase("pt-BR") ?? "";

const parseLocalDateTime = (value: string) => {
  const match = value.match(
    /(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/,
  );

  if (!match) return new Date(value);

  const [, year, month, day, hours, minutes, seconds = "00"] = match;
  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours),
    Number(minutes),
    Number(seconds),
  );
};

const formatDateTime = (date: Date) =>
  date.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });

export default function AppointmentCreationModal({
  appointmentToEdit,
  journeys,
  loading,
  mode = "create",
  onDelete,
  patients,
  patientJourneys,
  onClose,
  onSubmit,
  visible,
}: AppointmentCreationModalProps) {
  const isEditMode = mode === "edit" && Boolean(appointmentToEdit);
  const [patientSearch, setPatientSearch] = useState("");
  const [patient, setPatient] = useState<Patient | null>(null);
  const [journey, setJourney] = useState<JornadaDocument | null>(null);
  const [step, setStep] = useState<JourneyStep | null>(null);
  const [dateTime, setDateTime] = useState(new Date());
  const [pickerMode, setPickerMode] = useState<"date" | "time" | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showBlockedJourneyModal, setShowBlockedJourneyModal] = useState(false);
  const [blockedPatientName, setBlockedPatientName] = useState("");

  const resetForm = () => {
    setPatient(null);
    setPatientSearch("");
    setJourney(null);
    setStep(null);
    setDateTime(new Date());
    setPickerMode(null);
    setShowOptions(false);
    setShowBlockedJourneyModal(false);
    setBlockedPatientName("");
  };

  const initializeFromEdit = () => {
    if (!appointmentToEdit) return;

    const selectedPatient = patients.find(({ id }) => id === appointmentToEdit.patientId) ?? null;
    const patientJourney = selectedPatient
      ? patientJourneys.find(({ patientId }) => patientId === selectedPatient.id)
      : null;
    const selectedJourney = selectedPatient?.journeyId
      ? journeys.find(({ id }) => id === selectedPatient.journeyId) ?? null
      : null;
    const normalizedProcedure = normalizeText(appointmentToEdit.procedure);
    const matchedStep = patientJourney?.steps.find(({ title, description }) => {
      const titleMatch = normalizeText(title) === normalizedProcedure;
      const descriptionMatch = normalizeText(description) === normalizedProcedure;
      return titleMatch || descriptionMatch;
    }) ?? patientJourney?.steps.find(({ status }) => status !== "completed") ?? null;

    setPatient(selectedPatient);
    setPatientSearch(selectedPatient?.name ?? "");
    setJourney(selectedJourney);
    setStep(matchedStep ?? null);
    setDateTime(parseLocalDateTime(appointmentToEdit.scheduledAt));
    setPickerMode(null);
    setShowOptions(false);
  };

  useEffect(() => {
    if (visible && isEditMode && appointmentToEdit) {
      if (!patient || patient.id !== appointmentToEdit.patientId) {
        initializeFromEdit();
      }
      return;
    }

    if (!visible && patient) {
      resetForm();
    }
  }, [appointmentToEdit, isEditMode, patient, visible]);

  const filteredPatients = useMemo(() => {
    const query = patientSearch.trim().toLocaleLowerCase("pt-BR");
    if (!query) return patients;
    return patients.filter(({ name }) =>
      name.toLocaleLowerCase("pt-BR").includes(query),
    );
  }, [patientSearch, patients]);

  const patientJourney = patientJourneys.find(
    ({ patientId }) => patientId === patient?.id,
  );
  const linkedJourney = journeys.find(({ id }) => id === patient?.journeyId);
  const hasExistingJourney = Boolean(patientJourney && linkedJourney);
  const availableJourneys = journeys;
  const availableSteps = patientJourney?.steps.filter(
    ({ status }) => status !== "completed",
  ) ?? [];

  const selectPatient = (selected: Patient) => {
    if (isEditMode) return;

    const selectedJourneyState = patientJourneys.find(({ patientId }) => patientId === selected.id);
    if (selectedJourneyState?.currentStage === "abandoned") {
      setPatient(null);
      setPatientSearch("");
      setJourney(null);
      setStep(null);
      setShowOptions(false);
      setBlockedPatientName(selected.name);
      setShowBlockedJourneyModal(true);
      return;
    }

    setPatient(selected);
    setPatientSearch(selected.name);
    setJourney(null);
    setStep(null);
    setShowOptions(false);
  };

  const onPickerChange = (_event: DateTimePickerEvent, value?: Date) => {
    if (Platform.OS === "android") setPickerMode(null);
    if (value) setDateTime(value);
  };

  const submit = async () => {
    if (!isEditMode && patient?.id) {
      const selectedPatientJourneyState = patientJourneys.find(({ patientId }) => patientId === patient.id);
      if (selectedPatientJourneyState?.currentStage === "abandoned") {
        setBlockedPatientName(patient.name);
        setShowBlockedJourneyModal(true);
        return;
      }
    }

    const selectedJourney = hasExistingJourney ? linkedJourney : journey;
    if (!patient || !selectedJourney || (hasExistingJourney && !step) || loading) return;
    await onSubmit({
      appointmentId: isEditMode ? appointmentToEdit?.id : undefined,
      patient,
      journey: selectedJourney,
      dateTime,
      step: step ?? undefined,
    });
  };

  const deleteAppointment = async () => {
    if (!isEditMode || !appointmentToEdit || loading) return;
    await onDelete?.(appointmentToEdit.id);
  };

  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
      <Pressable onPress={onClose} style={styles.overlay}>
        <Pressable onPress={() => undefined} style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>{isEditMode ? "Editar agendamento" : "Novo agendamento"}</Text>
            <Pressable accessibilityLabel="Fechar" hitSlop={10} onPress={onClose}>
              <Ionicons color={Theme.text} name="close" size={26} />
            </Pressable>
          </View>

          <Text style={styles.label}>Paciente</Text>
          {isEditMode && patient ? (
            <View style={[styles.patientSearch, styles.patientLocked]}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientPhone}>{patient.phone}</Text>
            </View>
          ) : (
            <>
              <TextInput
                autoCapitalize="words"
                autoFocus
                editable={!isEditMode}
                onChangeText={setPatientSearch}
                placeholder="Pesquisar por nome"
                placeholderTextColor={Theme.lightText}
                style={styles.patientSearch}
                value={patientSearch}
              />
              <FlatList
                data={filteredPatients}
                keyboardShouldPersistTaps="handled"
                keyExtractor={({ id }) => id}
                renderItem={({ item }) => (
                  <Pressable onPress={() => selectPatient(item)} style={styles.patientOption}>
                    <Text style={styles.patientName}>{item.name}</Text>
                    <Text style={styles.patientPhone}>{item.phone}</Text>
                  </Pressable>
                )}
                style={styles.patientList}
              />
            </>
          )}

          <Text style={styles.label}>Data e horário</Text>
          <View style={styles.dateActions}>
            <Pressable onPress={() => setPickerMode("date")} style={styles.dateButton}>
              <Text style={styles.dateButtonText}>{formatDateTime(dateTime).split(",")[0]}</Text>
            </Pressable>
            <Pressable onPress={() => setPickerMode("time")} style={styles.dateButton}>
              <Text style={styles.dateButtonText}>{formatDateTime(dateTime).split(",")[1]?.trim()}</Text>
            </Pressable>
          </View>
          {pickerMode && (
            <DateTimePicker
              display={Platform.OS === "ios" ? "spinner" : "default"}
              mode={pickerMode}
              onChange={onPickerChange}
              style={styles.picker}
              value={dateTime}
            />
          )}

          <Text style={styles.label}>{hasExistingJourney ? "Etapa da jornada" : "Jornada"}</Text>
          <Pressable onPress={() => setShowOptions((value) => !value)} style={styles.selectedField}>
            <Text
              numberOfLines={1}
              style={[
                styles.selectedValue,
                !(hasExistingJourney ? step : journey) && styles.placeholder,
              ]}
            >
              {hasExistingJourney
                ? step?.title ?? (availableSteps.length ? "Selecione a etapa" : "Nenhuma etapa pendente")
                : journey?.nome ?? "Selecione a jornada"}
            </Text>
            <Ionicons color={Theme.primary} name="chevron-down" size={20} />
          </Pressable>
          {showOptions && !hasExistingJourney && availableJourneys.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => {
                setJourney(option);
                setShowOptions(false);
              }}
              style={styles.patientOption}
            >
              <Text style={styles.patientName}>{option.nome}</Text>
            </Pressable>
          ))}
          {showOptions && hasExistingJourney && availableSteps.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => {
                setStep(option);
                setShowOptions(false);
              }}
              style={styles.patientOption}
            >
              <Text style={styles.patientName}>{option.title}</Text>
              <Text style={styles.patientPhone}>{option.description}</Text>
            </Pressable>
          ))}

          <Pressable
            disabled={!patient || (!hasExistingJourney && !journey) || (hasExistingJourney && !step) || loading}
            onPress={() => void submit()}
            style={[styles.submitButton, (!patient || (!hasExistingJourney && !journey) || (hasExistingJourney && !step) || loading) && styles.submitDisabled]}
          >
            <Text style={styles.submitText}>{loading ? "Salvando..." : isEditMode ? "Salvar alterações" : "Adicionar agendamento"}</Text>
          </Pressable>

          {isEditMode && onDelete && (
            <Pressable
              disabled={loading}
              onPress={() => setShowDeleteConfirm(true)}
              style={[styles.deleteButton, loading && styles.submitDisabled]}
            >
              <Text style={styles.deleteButtonText}>Excluir agendamento</Text>
            </Pressable>
          )}
        </Pressable>
      </Pressable>

      <Modal animationType="fade" onRequestClose={() => setShowDeleteConfirm(false)} transparent visible={showDeleteConfirm}>
        <Pressable onPress={() => setShowDeleteConfirm(false)} style={styles.confirmOverlay}>
          <Pressable onPress={() => undefined} style={styles.confirmModal}>
            <Text style={styles.confirmTitle}>Deseja mesmo excluir o agendamento</Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={async () => {
                  setShowDeleteConfirm(false);
                  await deleteAppointment();
                }}
                style={({ pressed }) => [
                  styles.confirmPrimaryButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.confirmPrimaryText}>Continuar</Text>
              </Pressable>
              <Pressable
                onPress={() => setShowDeleteConfirm(false)}
                style={({ pressed }) => [
                  styles.confirmCancelButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.confirmCancelText}>Cancelar</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        animationType="fade"
        onRequestClose={() => setShowBlockedJourneyModal(false)}
        transparent
        visible={showBlockedJourneyModal}
      >
        <Pressable onPress={() => setShowBlockedJourneyModal(false)} style={styles.confirmOverlay}>
          <Pressable onPress={() => undefined} style={styles.confirmModal}>
            <Text style={styles.confirmTitle}>
              {blockedPatientName
                ? `A jornada de ${blockedPatientName} está abandonada. Reative o paciente antes de criar um agendamento.`
                : "A jornada deste paciente está abandonada. Reative o paciente antes de criar um agendamento."}
            </Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={() => setShowBlockedJourneyModal(false)}
                style={({ pressed }) => [
                  styles.confirmPrimaryButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.confirmPrimaryText}>Entendi</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </Modal>
  );
}
