import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import type { Appointment, Patient } from "@/core/types";

import { styles } from "./appointmentListItem.styles";

type AppointmentListItemProps = {
  appointment: Appointment;
  patient: Patient;
  onPress?: (appointment: Appointment) => void;
  onEdit?: (appointment: Appointment) => void;
};

const AppointmentListItem = ({
  appointment,
  patient,
  onPress,
  onEdit,
}: AppointmentListItemProps) => {
  const normalizedStatus = String(appointment.status ?? "agendado").trim().toLowerCase();
  const isEditableAppointment = ["agendado", "confirmado"].includes(normalizedStatus);
  const isCompletedAppointment = normalizedStatus === "realizado";
  const isLockedAppointment = ["cancelado", "faltou"].includes(normalizedStatus);
  const time = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(appointment.scheduledAt)
    ? appointment.scheduledAt.slice(11, 16)
    : "--:--";

  const renderStatusAction = () => {
    if (isCompletedAppointment) {
      return (
        <View style={styles.statusContainer}>
          <Ionicons color={Theme.journeyGreen} name="checkmark-circle" size={22} />
        </View>
      );
    }

    if (onEdit && isEditableAppointment) {
      return (
        <Pressable
          accessibilityLabel={`Editar agendamento de ${patient.name}`}
          hitSlop={10}
          onPress={(event) => {
            event.stopPropagation();
            onEdit(appointment);
          }}
          style={styles.editButton}
        >
          <Ionicons color={Theme.primary} name="pencil" size={20} />
        </Pressable>
      );
    }

    if (isLockedAppointment) {
      return (
        <View style={styles.statusContainer}>
          <Ionicons
            color={Theme.lightText}
            name={normalizedStatus === "cancelado" ? "close-circle" : "alert-circle"}
            size={18}
            style={styles.lockedStatus}
          />
        </View>
      );
    }

    return null;
  };

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={() => onPress?.(appointment)}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.time}>{time}</Text>

      {patient.avatar ? (
        <Image
          accessibilityLabel={`Foto de ${patient.name}`}
          source={patient.avatar}
          style={styles.avatar}
        />
      ) : (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarText}>
            {patient.name.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}

      <View style={styles.information}>
        <Text style={styles.name} numberOfLines={1}>
          {patient.name}
        </Text>
        <Text style={styles.procedure} numberOfLines={1}>
          {appointment.procedure}
        </Text>
      </View>

      <View style={styles.actions}>{renderStatusAction()}<Ionicons name="chevron-forward" size={22} style={styles.chevron} /></View>
    </Pressable>
  );
};

export default AppointmentListItem;
