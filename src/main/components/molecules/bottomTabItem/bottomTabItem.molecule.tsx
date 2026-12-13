import type { ReactNode } from "react";
import { Pressable, Text } from "react-native";

import { styles } from "./bottomTabItem.styles";

type BottomTabItemProps = {
  active: boolean;
  icon: ReactNode;
  label: string;
  onPress: () => void;
};

export default function BottomTabItem({
  active,
  icon,
  label,
  onPress,
}: BottomTabItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={styles.item}
    >
      {icon}
      <Text
        numberOfLines={2}
        style={[styles.text, active && styles.activeText]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
