import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";

import { styles } from "./patientSearchBar.styles";

type PatientSearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
};

const PatientSearchBar = ({
  value,
  onChangeText,
  onSubmit,
  placeholder = "Buscar paciente...",
  autoFocus = false,
}: PatientSearchBarProps) => {
  const submitSearch = () => {
    onSubmit?.(value.trim());
  };

  return (
    <View style={styles.container}>
      <Ionicons
        accessibilityElementsHidden
        color={Theme.text}
        importantForAccessibility="no-hide-descendants"
        name="menu-outline"
        size={24}
      />

      <TextInput
        accessibilityLabel="Buscar paciente"
        autoCapitalize="words"
        autoCorrect={false}
        autoFocus={autoFocus}
        onChangeText={onChangeText}
        onSubmitEditing={submitSearch}
        placeholder={placeholder}
        placeholderTextColor={Theme.lightText}
        returnKeyType="search"
        style={styles.input}
        value={value}
      />

      <Pressable
        accessibilityLabel="Pesquisar"
        accessibilityRole="button"
        hitSlop={10}
        onPress={submitSearch}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Ionicons color={Theme.text} name="search-outline" size={24} />
      </Pressable>
    </View>
  );
};

export default PatientSearchBar;
