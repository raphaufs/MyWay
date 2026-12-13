import { Pressable, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Theme } from "@/common";

import { styles } from "./patientFilterButton.styles";

type PatientFilterButtonProps = {
  onPress: () => void;
  active?: boolean;
  expanded?: boolean;
};

const PatientFilterButton = ({
  onPress,
  active = false,
  expanded = false,
}: PatientFilterButtonProps) => {
  return (
    <Pressable
      accessibilityLabel="Filtrar pacientes"
      accessibilityRole="button"
      accessibilityState={{ expanded, selected: active }}
      hitSlop={10}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <MaterialCommunityIcons
        color={active ? Theme.primary : Theme.text}
        name="filter-outline"
        size={40}
      />
      {active && <View style={styles.indicator} />}
    </Pressable>
  );
};

export default PatientFilterButton;
