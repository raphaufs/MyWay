import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Theme } from "@/common";
import { styles } from "./loginForm.styles";

type LoginFormProps = {
  email: string;
  loading: boolean;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
};

export default function LoginForm({
  email,
  loading,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginFormProps) {
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const disabled = !email || !password || loading;

  return (
    <View style={styles.card}>
      <Text style={styles.welcomeTitle}>Bem-vindo(a)!</Text>
      <Text style={styles.welcomeDescription}>Faça login para continuar</Text>

      <Text style={styles.label}>E-mail</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={24} color={Theme.primary} />
        <TextInput
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          onChangeText={onEmailChange}
          placeholder="seu@email.com"
          placeholderTextColor={Theme.lightText}
          selectionColor={Theme.primary}
          style={styles.input}
          value={email}
        />
      </View>

      <Text style={styles.label}>Senha</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={24} color={Theme.primary} />
        <TextInput
          autoComplete="password"
          onChangeText={onPasswordChange}
          placeholder="••••••••"
          placeholderTextColor={Theme.lightText}
          secureTextEntry={!showPassword}
          selectionColor={Theme.primary}
          style={styles.input}
          value={password}
        />
        <Pressable
          accessibilityLabel={showPassword ? "Ocultar senha" : "Mostrar senha"}
          hitSlop={10}
          onPress={() => setShowPassword((current) => !current)}
        >
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={25}
            color="#6D748E"
          />
        </Pressable>
      </View>

      <View style={styles.optionsRow}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: rememberMe }}
          onPress={() => setRememberMe((current) => !current)}
          style={styles.rememberOption}
        >
          <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
            {rememberMe && (
              <Ionicons name="checkmark" size={16} color={Theme.textSecondary} />
            )}
          </View>
          <Text style={styles.optionText}>Lembrar de mim</Text>
        </Pressable>
        <Text style={styles.link}>Esqueci minha senha</Text>
      </View>

      <Pressable
        disabled={disabled}
        onPress={onSubmit}
        style={({ pressed }) => [
          styles.loginButton,
          disabled && styles.loginButtonDisabled,
          pressed && styles.loginButtonPressed,
        ]}
      >
        <Text style={styles.loginButtonText}>
          {loading ? "Entrando..." : "Entrar"}
        </Text>
      </Pressable>
    </View>
  );
}
