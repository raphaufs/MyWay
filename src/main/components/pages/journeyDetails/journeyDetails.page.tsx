import { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import type { ImageSourcePropType } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Theme } from "@/common";
import { useRemoteData } from "@/core/context/remoteData.context";
import {
  createPatientStep,
  updatePatientStep,
} from "@/core/repositories/journey.repository";
import { updateAppointment } from "@/core/repositories/appointment.repository";
import { validateAttachment } from "@/core/utils/attachmentValidation";
import type { AppStackParamList } from "@/main/routes/types";

import { styles } from "./journeyDetails.styles";

type JourneyDetailsProps = NativeStackScreenProps<
  AppStackParamList,
  "DetalhesJornada"
>;

type AttachmentItem = {
  uri: string;
  name?: string;
  type?: string;
  isImage?: boolean;
  mimeType?: string;
};

const formatDate = (date?: string) => {
  if (!date) {
    return "Data não informada";
  }

  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
};

export default function JourneyDetails({
  navigation,
  route,
}: JourneyDetailsProps) {
  const { patientId, stepId } = route.params;
  const { appointments, journeys, reload } = useRemoteData();
  const journey = journeys.find((item) => item.patientId === patientId);
  const step = journey?.steps.find((item) => item.id === stepId);
  const [notes, setNotes] = useState(step?.notes ?? "");
  const [attachments, setAttachments] = useState<AttachmentItem[]>(
    (step?.attachments ?? []).map((attachment) => {
      const value = attachment as { uri?: string; name?: string; type?: string };
      const uri = typeof value?.uri === "string" ? value.uri : "";
      return {
        uri,
        name: value?.name ?? uri.split("/").pop() ?? "Arquivo",
        type: value?.type ?? "application/octet-stream",
        isImage: typeof value?.type === "string" ? value.type.startsWith("image/") : true,
      };
    }),
  );
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const isJourneyAbandoned = journey?.currentStage === "abandoned";
  const canToggleJourneyStatus = !!step && step.status !== "completed";
  const journeyStatusActionLabel = isJourneyAbandoned
    ? "Retomar jornada do paciente"
    : "Abandonar jornada do paciente";

  const handleOverflowPress = () => {
    if (!step) {
      return;
    }

    if (step.status === "completed") {
      Alert.alert(
        "Jornada concluída",
        "A jornada está concluída e não pode ser abandonada.",
      );
      return;
    }

    setMenuVisible(true);
  };

  if (!step || !journey) {
    return (
      <View style={styles.notFoundContainer}>
        <Pressable onPress={navigation.goBack} style={styles.notFoundBack}>
          <Ionicons color={Theme.text} name="arrow-back" size={32} />
        </Pressable>
        <Text style={styles.notFoundText}>Etapa não encontrada</Text>
      </View>
    );
  }

  const canAdvance =
    step.status === "current" &&
    journey.steps.findIndex((item) => item.id === step.id) <
      journey.steps.length - 1;
  const canComplete =
    step.status === "current" &&
    journey.steps.findIndex((item) => item.id === step.id) ===
      journey.steps.length - 1;

  const ensureExecution = async (status: string) => {
    if (step.executionId) return step.executionId;
    if (!step.definitionId) throw new Error("Definição da etapa não encontrada.");
    const created = await createPatientStep({
      etapaJornadaID: step.definitionId,
      pacienteID: patientId,
      observacoes: notes,
      status,
      dataInicio: new Date().toISOString(),
      dataFim: null,
      anexos: [],
      fotoUrl: null,
    });
    return created.id;
  };

  const normalizeText = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();

  const syncCompletedAppointmentStatus = async (completedStepTitle: string) => {
    const targetType = normalizeText(completedStepTitle);
    const matchingAppointments = appointments.filter((appointment) => {
      if (appointment.patientId !== patientId) return false;

      const appointmentType = normalizeText(appointment.procedure || "");
      return (
        appointmentType === targetType ||
        appointmentType.includes(targetType) ||
        targetType.includes(appointmentType) ||
        (targetType.includes("avaliacao") && appointmentType.includes("avali")) ||
        (appointmentType.includes("avaliacao") && targetType.includes("avali"))
      );
    });

    for (const appointment of matchingAppointments) {
      await updateAppointment(appointment.id, { status: "realizado" });
    }
  };

  const getAttachmentPayload = () => {
    const images = attachments.filter((attachment) => attachment.isImage);
    const documents = attachments.filter((attachment) => !attachment.isImage);
    const primaryImage = images[0]?.uri ?? null;
    const extraImages = images.slice(1);

    return {
      fotoUrl: primaryImage,
      anexos: [...extraImages, ...documents].map((attachment) => ({
        nome: attachment.name ?? "arquivo",
        tipo: attachment.type ?? attachment.mimeType ?? "application/octet-stream",
        url: attachment.uri,
      })),
    };
  };

  const runMutation = async (mutation: () => Promise<void>) => {
    setSaving(true);
    try {
      await mutation();
      await reload();
      return true;
    } catch (caught) {
      Alert.alert(
        "Não foi possível salvar",
        caught instanceof Error ? caught.message : "Tente novamente.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveChanges = async () => {
    Keyboard.dismiss();
    await runMutation(async () => {
      const executionId = await ensureExecution(
        step.status === "current" ? "ativo" : "pendente",
      );
      const attachmentPayload = getAttachmentPayload();
      await updatePatientStep(executionId, {
        observacoes: notes,
        ...attachmentPayload,
      });
      setSaved(true);
    });
  };

  const advanceStep = async () => {
    const stepIndex = journey.steps.findIndex(({ id }) => id === step.id);
    const next = journey.steps[stepIndex + 1];
    const success = await runMutation(async () => {
      const executionId = await ensureExecution("ativo");
      const attachmentPayload = getAttachmentPayload();
      await updatePatientStep(executionId, {
        observacoes: notes,
        status: "concluida",
        dataFim: new Date().toISOString(),
        ...attachmentPayload,
      });
      await syncCompletedAppointmentStatus(step.title);
      if (!next.executionId && next.definitionId) {
        await createPatientStep({
          etapaJornadaID: next.definitionId,
          pacienteID: patientId,
          observacoes: "",
          status: "ativo",
          dataInicio: new Date().toISOString(),
          dataFim: null,
          anexos: [],
          fotoUrl: null,
        });
      }
    });
    if (success) navigation.goBack();
  };

  const completeAppointment = async () => {
    const success = await runMutation(async () => {
      const executionId = await ensureExecution("ativo");
      const attachmentPayload = getAttachmentPayload();
      await updatePatientStep(executionId, {
        observacoes: notes,
        status: "concluida",
        dataFim: new Date().toISOString(),
        ...attachmentPayload,
      });
      await syncCompletedAppointmentStatus(step.title);
    });
    if (success) navigation.goBack();
  };

  const toggleJourneyStatus = async () => {
    const nextStatus = isJourneyAbandoned ? "pendente" : "abandonada";
    const success = await runMutation(async () => {
      const executionId = await ensureExecution(
        step.status === "current" ? "ativo" : "pendente",
      );
      const attachmentPayload = getAttachmentPayload();
      await updatePatientStep(executionId, {
        observacoes: notes,
        status: nextStatus,
        ...attachmentPayload,
      });
    });

    if (success) {
      setConfirmVisible(false);
      setMenuVisible(false);
      navigation.goBack();
    }
  };

  const handleAttachmentSelection = async (mode: "image" | "document") => {
    try {
      if (mode === "image") {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          Alert.alert(
            "Permissão necessária",
            "É necessário permitir acesso às fotos para anexar imagens.",
          );
          return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
          allowsEditing: false,
          allowsMultipleSelection: true,
          mediaTypes: ["images"],
          quality: 0.85,
          selectionLimit: 0,
        });

        if (result.canceled || !result.assets?.length) return;

        const acceptedAttachments = result.assets
          .map((asset) =>
            validateAttachment({
              uri: asset.uri,
              name: asset.fileName ?? `image-${Date.now()}.jpg`,
              mimeType: asset.mimeType ?? "image/jpeg",
              size: asset.fileSize,
              type: asset.type ?? "image",
            }),
          )
          .filter((item): item is Exclude<typeof item, { valid: false }> => item.valid)
          .map((item) => ({
            uri: item.uri,
            name: item.name,
            type: item.type,
            isImage: item.isImage,
            mimeType: item.mimeType,
          }));

        if (!acceptedAttachments.length) {
          Alert.alert("Arquivo inválido", "Nenhum arquivo válido foi selecionado.");
          return;
        }

        const invalidFiles = result.assets.filter((asset) => {
          const candidate = validateAttachment({
            uri: asset.uri,
            name: asset.fileName ?? `image-${Date.now()}.jpg`,
            mimeType: asset.mimeType ?? "image/jpeg",
            size: asset.fileSize,
            type: asset.type ?? "image",
          });
          return !candidate.valid;
        });

        if (invalidFiles.length) {
          Alert.alert(
            "Arquivos ignorados",
            invalidFiles
              .map((asset) => asset.fileName ?? "imagem")
              .join(", ") + " não podem ser anexados.",
          );
        }

        setAttachments((current) => [...current, ...acceptedAttachments]);
        setSaved(false);
        return;
      }

      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: true,
        type: ["application/pdf", "text/plain", "text/csv"],
      });

      if (result.canceled || !result.assets?.length) return;

      const acceptedAttachments = result.assets
        .map((asset) =>
          validateAttachment({
            uri: asset.uri,
            name: asset.name,
            mimeType: asset.mimeType,
            size: asset.size,
            type: asset.mimeType ?? "application/octet-stream",
          }),
        )
        .filter((item): item is Exclude<typeof item, { valid: false }> => item.valid)
        .map((item) => ({
          uri: item.uri,
          name: item.name,
          type: item.type,
          isImage: item.isImage,
          mimeType: item.mimeType,
        }));

      if (!acceptedAttachments.length) {
        Alert.alert("Arquivo inválido", "Nenhum documento válido foi selecionado.");
        return;
      }

      const invalidFiles = result.assets.filter((asset) => {
        const candidate = validateAttachment({
          uri: asset.uri,
          name: asset.name,
          mimeType: asset.mimeType,
          size: asset.size,
          type: asset.mimeType ?? "application/octet-stream",
        });
        return !candidate.valid;
      });

      if (invalidFiles.length) {
        Alert.alert(
          "Arquivos ignorados",
          invalidFiles.map((asset) => asset.name).join(", ") + " não podem ser anexados.",
        );
      }

      setAttachments((current) => [...current, ...acceptedAttachments]);
      setSaved(false);
    } catch (error) {
      Alert.alert(
        "Não foi possível selecionar o arquivo",
        error instanceof Error ? error.message : "Tente novamente.",
      );
    }
  };

  const chooseAttachmentSource = () => {
    Alert.alert("Adicionar anexo", "Escolha o tipo de arquivo.", [
      {
        text: "Foto",
        onPress: () => handleAttachmentSelection("image"),
      },
      {
        text: "Arquivo",
        onPress: () => handleAttachmentSelection("document"),
      },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Voltar"
          accessibilityRole="button"
          hitSlop={12}
          onPress={navigation.goBack}
        >
          <Ionicons color={Theme.text} name="arrow-back" size={36} />
        </Pressable>
        <Text style={styles.headerTitle}>{step.title}</Text>
        <Pressable
          accessibilityLabel="Mais opções"
          accessibilityRole="button"
          hitSlop={12}
          onPress={handleOverflowPress}
        >
          <Ionicons color={Theme.text} name="ellipsis-horizontal" size={36} />
        </Pressable>
      </View>

      <Modal onRequestClose={() => setMenuVisible(false)} transparent visible={menuVisible}>
        <Pressable onPress={() => setMenuVisible(false)} style={styles.dropdownOverlay}>
          <Pressable onPress={() => undefined} style={styles.dropdownMenu}>
            {canToggleJourneyStatus && (
              <Pressable
                onPress={() => {
                  setMenuVisible(false);
                  setConfirmVisible(true);
                }}
                style={styles.dropdownOption}
              >
                <Text style={styles.dropdownOptionText}>{journeyStatusActionLabel}</Text>
              </Pressable>
            )}
          </Pressable>
        </Pressable>
      </Modal>

      <Modal onRequestClose={() => setConfirmVisible(false)} transparent visible={confirmVisible}>
        <Pressable onPress={() => setConfirmVisible(false)} style={styles.confirmOverlay}>
          <View style={styles.confirmModal}>
            <Text style={styles.confirmTitle}>Deseja {isJourneyAbandoned ? "reativar" : "abandonar"} a jornada desse paciente?</Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={toggleJourneyStatus}
                style={({ pressed }) => [
                  styles.confirmPrimaryButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.confirmPrimaryText}>Avançar</Text>
              </Pressable>
              <Pressable
                onPress={() => setConfirmVisible(false)}
                style={({ pressed }) => [
                  styles.confirmCancelButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.confirmCancelText}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <MaterialCommunityIcons
            color={Theme.text}
            name="briefcase-outline"
            size={42}
          />
          <View style={styles.summaryInformation}>
            <Text style={styles.summaryTitle}>{step.title}</Text>
            <Text style={styles.summaryDescription}>{step.description}</Text>
          </View>
          <Text style={styles.date}>{formatDate(step.date)}</Text>
        </View>

        <Text style={styles.sectionTitle}>Anotações</Text>
        <View style={styles.editor}>
          <View style={styles.toolbar}>
            <Text style={styles.bold}>B</Text>
            <Text style={styles.italic}>I</Text>
            <Text style={styles.underline}>U</Text>
            <MaterialCommunityIcons name="format-list-bulleted" size={28} />
            <MaterialCommunityIcons name="format-align-left" size={28} />
            <MaterialCommunityIcons name="format-align-center" size={28} />
            <MaterialCommunityIcons name="format-align-right" size={28} />
            <MaterialCommunityIcons name="format-align-justify" size={28} />
          </View>
          <TextInput
            accessibilityLabel="Anotações da etapa"
            multiline
            onChangeText={(value) => {
              setNotes(value);
              setSaved(false);
            }}
            style={styles.notesInput}
            textAlignVertical="top"
            value={notes}
          />
        </View>

        <Text style={styles.sectionTitle}>Fotos e anexos</Text>
        <View style={styles.attachments}>
          {attachments.map((attachment, index) => (
            <View key={`${attachment.uri}-${index}`} style={styles.attachmentContainer}>
              {attachment.isImage ? (
                <Image source={{ uri: attachment.uri }} style={styles.attachment} />
              ) : (
                <View style={styles.attachmentPlaceholder}>
                  <MaterialCommunityIcons
                    color={Theme.primary}
                    name="file-document-outline"
                    size={32}
                  />
                  <Text style={styles.attachmentPlaceholderText} numberOfLines={2}>
                    {attachment.name ?? "Arquivo"}
                  </Text>
                </View>
              )}
              <Pressable
                accessibilityLabel={`Remover anexo ${index + 1}`}
                onPress={() =>
                  setAttachments((current) =>
                    current.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
                style={styles.removeAttachment}
              >
                <Ionicons color={Theme.textSecondary} name="close" size={16} />
              </Pressable>
            </View>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={chooseAttachmentSource}
          style={styles.uploadArea}
        >
          <Text style={styles.uploadTitle}>＋ Adicionar fotos ou arquivos</Text>
          <Text style={styles.uploadDescription}>
            JPG, PNG, PDF, TXT e CSV até 10 MB
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={saving}
          onPress={saveChanges}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>
            {saved ? "Alterações salvas" : "Salvar Alterações"}
          </Text>
        </Pressable>

        {canAdvance && (
          <Pressable
            accessibilityRole="button"
            disabled={saving}
            onPress={advanceStep}
            style={({ pressed }) => [
              styles.primaryButton,
              styles.advanceButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              Avançar para Próxima Etapa
            </Text>
          </Pressable>
        )}

        {canComplete && (
          <Pressable
            accessibilityRole="button"
            disabled={saving}
            onPress={completeAppointment}
            style={({ pressed }) => [
              styles.primaryButton,
              styles.advanceButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              Concluir Atendimento
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}
