import { Image, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { Patient, PatientJourney } from "@/core/types";
import { JourneyStageBadge } from "@/main/components/atoms";

import { styles } from "./patientListItem.styles";

type PatientListItemProps = {
  patient: Patient;
  journey?: PatientJourney;
  onPress?: (patient: Patient) => void;
};

const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length !== 11) {
    return phone;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const PatientListItem = ({
  patient,
  journey,
  onPress,
}: PatientListItemProps) => {
  const handlePress = () => {
    onPress?.(patient);
  };

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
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
        <Text style={styles.phone} numberOfLines={1}>
          {formatPhone(patient.phone)}
        </Text>
      </View>

      {journey && (
        <JourneyStageBadge
          stage={journey.completedAt ? "completed" : journey.currentStage}
        />
      )}

      <Ionicons name="chevron-forward" size={24} style={styles.chevron} />
    </Pressable>
  );
};

export default PatientListItem;
