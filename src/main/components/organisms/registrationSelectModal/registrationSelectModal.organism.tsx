import { Modal, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { styles } from "./registrationSelectModal.styles";

type RegistrationSelectModalProps = {
  options: string[];
  title: string;
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
};

export default function RegistrationSelectModal({
  options,
  title,
  visible,
  onClose,
  onSelect,
}: RegistrationSelectModalProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <Pressable
        accessibilityRole="button"
        onPress={onClose}
        style={styles.overlay}
      >
        <Pressable onPress={() => undefined} style={styles.modal}>
          <View style={styles.header}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
            <Pressable
              accessibilityLabel="Fechar seleção"
              hitSlop={10}
              onPress={onClose}
            >
              <Ionicons name="close" size={26} color={Theme.text} />
            </Pressable>
          </View>

          {options.map((option) => (
            <Pressable
              key={option}
              onPress={() => onSelect(option)}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.optionPressed,
              ]}
            >
              <Text ellipsizeMode="tail" numberOfLines={1} style={styles.optionText}>
                {option}
              </Text>
              <Ionicons name="chevron-forward" size={20} color={Theme.primary} />
            </Pressable>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
