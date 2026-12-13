import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { styles } from "./dashboardTreatmentCard.styles";

type DashboardTreatmentCardProps = {
  patientCount: number;
  onPress: () => void;
};

export default function DashboardTreatmentCard({
  patientCount,
  onPress,
}: DashboardTreatmentCardProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Siso, extração, ${patientCount} pacientes. Ver detalhes`}
      activeOpacity={0.75}
      onPress={onPress}
      style={styles.container}
    >
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons
          name="tooth-outline"
          size={54}
          color={Theme.textSecondary}
        />
      </View>

      <View style={styles.content}>
        <Text
          adjustsFontSizeToFit
          minimumFontScale={0.65}
          numberOfLines={1}
          style={styles.title}
        >
          Siso (Extração)
        </Text>
        <Text style={styles.count}>{patientCount}</Text>
        <Text style={styles.countLabel}>pacientes</Text>
      </View>

      <View style={styles.action}>
        <Text style={styles.actionText}>Ver detalhes</Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={32}
          color={Theme.text}
        />
      </View>
    </TouchableOpacity>
  );
}
