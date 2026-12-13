import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import type { Patient } from "@/core/types";

import { styles } from "./patientProfileHeader.styles";

type PatientProfileHeaderProps = {
  patient: Patient;
  onBack: () => void;
  onMenuPress?: () => void;
};

const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length !== 11) {
    return phone;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const PatientProfileHeader = ({
  patient,
  onBack,
  onMenuPress,
}: PatientProfileHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Pressable
          accessibilityLabel="Voltar"
          accessibilityRole="button"
          hitSlop={12}
          onPress={onBack}
          style={styles.backButton}
        >
          <Ionicons color={Theme.textSecondary} name="arrow-back" size={36} />
        </Pressable>

        <Pressable
          accessibilityLabel="Mais opções"
          accessibilityRole="button"
          disabled={!onMenuPress}
          hitSlop={12}
          onPress={onMenuPress}
          style={styles.menuButton}
        >
          <Ionicons
            color={Theme.textSecondary}
            name="ellipsis-horizontal"
            size={36}
          />
        </Pressable>
      </View>

      <View style={styles.summary}>
        <Text style={styles.name}>{patient.name}</Text>
        <Text style={styles.phone}>{formatPhone(patient.phone)}</Text>
      </View>

      {patient.avatar ? (
        <Image
          accessibilityLabel={`Foto de ${patient.name}`}
          source={patient.avatar}
          style={styles.avatar}
        />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.avatarText}>
            {patient.name.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}
    </View>
  );
};

export default PatientProfileHeader;
