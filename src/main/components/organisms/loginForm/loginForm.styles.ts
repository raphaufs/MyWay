import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  card: { padding: 24, borderRadius: 22, backgroundColor: Theme.background, shadowColor: "#7567A8", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 20, elevation: 5 },
  welcomeTitle: { color: "#111936", fontSize: 26, lineHeight: 32, fontWeight: "700" },
  welcomeDescription: { marginTop: 4, marginBottom: 24, color: "#69708A", fontSize: 16 },
  label: { marginBottom: 8, color: "#111936", fontSize: 16, fontWeight: "600" },
  inputContainer: { height: 54, flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 18, paddingHorizontal: 14, borderWidth: 1, borderColor: "#D7D2F1", borderRadius: 12, backgroundColor: "#FCFBFF" },
  input: { flex: 1, minWidth: 0, height: "100%", paddingVertical: 0, color: Theme.text, fontSize: 16 },
  optionsRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  rememberOption: { minWidth: 0, flexDirection: "row", alignItems: "center" },
  checkbox: { width: 23, height: 23, alignItems: "center", justifyContent: "center", marginRight: 8, borderWidth: 1.5, borderColor: "#737A93", borderRadius: 5, backgroundColor: Theme.background },
  checkboxChecked: { borderColor: Theme.primary, backgroundColor: Theme.primary },
  optionText: { color: "#626A83", fontSize: 14 },
  link: { flexShrink: 1, color: Theme.primary, fontSize: 14, textDecorationLine: "underline", textAlign: "right" },
  loginButton: { height: 54, alignItems: "center", justifyContent: "center", marginTop: 25, borderRadius: 12, backgroundColor: Theme.primary },
  loginButtonDisabled: { opacity: 0.45 },
  loginButtonPressed: { opacity: 0.8 },
  loginButtonText: { color: Theme.textSecondary, fontSize: 18, fontWeight: "600" },
});
