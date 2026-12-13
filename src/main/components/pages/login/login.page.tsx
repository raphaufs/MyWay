import { useState } from "react";
import { Alert } from "react-native";

import { AuthService } from "@/core/services";
import { LoginForm } from "@/main/components/organisms";
import { Authentication } from "@/main/components/templates";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await AuthService.login(email, password);
    } catch {
      Alert.alert(
        "Não foi possível entrar",
        "Confira o e-mail e a senha e tente novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Authentication>
      <LoginForm
        email={email}
        loading={isLoading}
        password={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
      />
    </Authentication>
  );
}
