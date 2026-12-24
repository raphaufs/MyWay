import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Theme } from "@/common";
import type { JourneyStep } from "@/core/types";
import { useRemoteData } from "@/core/context/remoteData.context";
import { isValidEmail } from "@/core/utils/email";
import { updatePatient } from "@/core/repositories/patient.repository";
import { PatientInfoRow } from "@/main/components/molecules";
import {
  PatientJourneyTimeline,
  PatientProfileHeader,
} from "@/main/components/organisms";
import type { AppStackParamList } from "@/main/routes/types";

import { styles } from "./patient.styles";

type PatientProps = NativeStackScreenProps<AppStackParamList, "Paciente">;

const formatBirthDate = (birthDate?: string) => {
  if (!birthDate) {
    return "Não informado";
  }

  const [year, month, day] = birthDate.split("-");

  return `${day}/${month}/${year}`;
};

const formatCpf = (cpf: string) => {
  const digits = cpf.replace(/\D/g, "");

  if (digits.length !== 11) {
    return cpf;
  }

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length !== 11) {
    return phone;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

export default function Patient({ navigation, route }: PatientProps) {
  const { journeys, patients, reload } = useRemoteData();
  const [, setRefreshVersion] = useState(0);
  const [menuVisible, setMenuVisible] = useState(false);
  const [emailNotificationsOptIn, setEmailNotificationsOptIn] = useState(false);
  const [savingEmailPreference, setSavingEmailPreference] = useState(false);

  const patient = patients.find(({ id }) => id === route.params.patientId);
  const journey = journeys.find(({ patientId }) => patientId === route.params.patientId);

  useEffect(() => {
    setEmailNotificationsOptIn(patient?.emailNotificationsOptIn ?? false);
  }, [patient?.emailNotificationsOptIn, patient?.id]);

  useFocusEffect(
    useCallback(() => {
      setRefreshVersion((current) => current + 1);
    }, []),
  );

  const openJourneyStep = (step: JourneyStep) => {
    navigation.navigate("DetalhesJornada", {
      patientId: route.params.patientId,
      stepId: step.id,
    });
  };

  const openEditPatient = () => {
    setMenuVisible(false);
    navigation.navigate("CadastroPaciente", {
      mode: "edit",
      patientId: route.params.patientId,
    });
  };

  const updateEmailPreference = async (enabled: boolean) => {
    if (!patient || savingEmailPreference) return;

    if (enabled && !isValidEmail(patient.email?.trim() ?? "")) {
      Alert.alert(
        "E-mail inválido",
        "Atualize o e-mail do paciente antes de ativar as notificações.",
      );
      return;
    }

    setSavingEmailPreference(true);
    try {
      await updatePatient(patient.id, { emailNotificationsOptIn: enabled });
      setEmailNotificationsOptIn(enabled);
      await reload();
    } catch (caught) {
      Alert.alert(
        "Não foi possível atualizar",
        caught instanceof Error ? caught.message : "Tente novamente.",
      );
    } finally {
      setSavingEmailPreference(false);
    }
  };

  if (!patient) {
    return (
      <View style={styles.notFoundContainer}>
        <Pressable
          accessibilityLabel="Voltar"
          accessibilityRole="button"
          hitSlop={12}
          onPress={navigation.goBack}
          style={styles.notFoundBackButton}
        >
          <Ionicons color={Theme.text} name="arrow-back" size={32} />
        </Pressable>
        <Text style={styles.notFoundText}>Paciente não encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <PatientProfileHeader
          patient={patient}
          onBack={navigation.goBack}
          onMenuPress={() => setMenuVisible(true)}
        />

        <Modal onRequestClose={() => setMenuVisible(false)} transparent visible={menuVisible}>
          <Pressable onPress={() => setMenuVisible(false)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.15)" }}>
            <View style={{ position: "absolute", top: 80, right: 18, backgroundColor: Theme.background, borderRadius: 12, paddingVertical: 8, width: 220, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10, elevation: 8 }}>
              <Pressable onPress={openEditPatient} style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingVertical: 12 }}>
                <Ionicons color={Theme.text} name="create-outline" size={22} />
                <Text style={{ color: Theme.text, fontSize: 16 }}>Editar paciente</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>

        <View style={styles.patientInformation}>
          <PatientInfoRow
            icon="calendar-outline"
            label="Data de Nascimento"
            value={formatBirthDate(patient.birthDate)}
          />
          <PatientInfoRow
            icon="mail-outline"
            label="Email"
            value={patient.email ?? "Não informado"}
          />
          <PatientInfoRow
            icon="pricetag-outline"
            label="CPF"
            value={formatCpf(patient.cpf)}
          />
          <PatientInfoRow
            icon="call-outline"
            label="Telefone"
            value={formatPhone(patient.phone)}
          />
        </View>

        {patient.email?.trim() && (
          <View style={styles.emailNotifications}>
            <View style={styles.emailNotificationsCopy}>
              <Text style={styles.emailNotificationsTitle}>
                Notificações por e-mail
              </Text>
              <Text style={styles.emailNotificationsDescription}>
                Receber confirmações e lembretes de consultas
              </Text>
            </View>
            <Switch
              accessibilityLabel="Receber notificações por e-mail"
              disabled={savingEmailPreference}
              onValueChange={(enabled) => void updateEmailPreference(enabled)}
              value={emailNotificationsOptIn}
            />
          </View>
        )}

        <View style={styles.journey}>
          {journey ? (
            <PatientJourneyTimeline
              steps={journey.steps}
              onStepPress={openJourneyStep}
            />
          ) : (
            <Text style={styles.emptyJourney}>
              Nenhuma jornada encontrada.
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
