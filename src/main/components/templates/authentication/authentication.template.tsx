import type { ReactNode } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";

import { styles } from "./authentication.styles";

type AuthenticationProps = {
  children: ReactNode;
};

export default function Authentication({
  children,
}: AuthenticationProps) {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.screen}>
      <View pointerEvents="none" style={styles.topDecoration} />
      <View pointerEvents="none" style={styles.bottomDecoration} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.brand}>
          <Image accessibilityLabel="Logo MyWay" resizeMode="contain" source={require("../../../../assets/LogoMyWay.png")} style={styles.logo} />
          <Text style={styles.brandName}><Text style={styles.brandNameDark}>My</Text>Way</Text>
          <Text style={styles.tagline}>Organize atendimentos.</Text>
          <Text style={styles.tagline}>Acompanhe jornadas. Transforme vidas.</Text>
        </View>
        {children}
        <View style={styles.accountArea}>
          <Text style={styles.accountText}>Ainda não tem uma conta?</Text>
          <Text style={styles.createAccount}>Criar conta</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
