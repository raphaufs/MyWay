import { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { styles } from "./registrationField.styles";

type RegistrationFieldProps = Pick<
  TextInputProps,
  "autoCapitalize" | "keyboardType" | "maxLength" | "onSubmitEditing"
> & {
  label: string;
  value: string;
  placeholder: string;
  onChangeText?: (value: string) => void;
  onPress?: () => void;
  icon?: "calendar-outline" | "chevron-down";
};

export default function RegistrationField({
  label,
  value,
  placeholder,
  onChangeText,
  onPress,
  icon,
  ...inputProps
}: RegistrationFieldProps) {
  const [editing, setEditing] = useState(false);
  const isSelectable = Boolean(onPress);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.field}>
        {editing && !isSelectable ? (
          <TextInput
            autoFocus
            onBlur={() => setEditing(false)}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={Theme.lightText}
            selectionColor={Theme.primary}
            style={styles.input}
            value={value}
            {...inputProps}
          />
        ) : (
          <Pressable
            accessibilityRole={isSelectable ? "button" : undefined}
            onPress={onPress ?? (() => setEditing(true))}
            style={styles.display}
          >
            <Text
              ellipsizeMode="tail"
              numberOfLines={1}
              style={[styles.value, !value && styles.placeholder]}
            >
              {value || placeholder}
            </Text>
          </Pressable>
        )}

        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={Theme.text}
            pointerEvents="none"
            style={styles.icon}
          />
        )}
      </View>
    </View>
  );
}
