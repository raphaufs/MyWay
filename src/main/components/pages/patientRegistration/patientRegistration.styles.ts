import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingBottom: 38 },
  description: {
    maxWidth: 360,
    color: Theme.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "600",
  },
  sectionTitle: {
    marginTop: 14,
    marginBottom: 8,
    color: Theme.primary,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  emailConsent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
  },
  emailConsentText: {
    flex: 1,
    color: Theme.text,
    fontSize: 14,
    lineHeight: 20,
  },
  saveButton: {
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    marginTop: 14,
    borderRadius: 10,
    backgroundColor: Theme.primary,
  },
  saveButtonText: {
    color: Theme.textSecondary,
    fontSize: 16,
  },
});
