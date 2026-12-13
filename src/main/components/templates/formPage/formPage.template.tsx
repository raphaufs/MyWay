import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { PageHeader } from "@/main/components/organisms";
import { styles } from "./formPage.styles";

type FormPageProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  onBack: () => void;
  onMore?: () => void;
  title: string;
};

export default function FormPage({
  children,
  contentContainerStyle,
  onBack,
  onMore,
  title,
}: FormPageProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <PageHeader title={title} onBack={onBack} onMore={onMore} />
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
