import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 8,
    paddingBottom: 28,
  },

  summaryCard: {
    minHeight: 124,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: Theme.primary,
  },

  summaryTotal: {
    color: Theme.textSecondary,
    fontSize: 44,
    lineHeight: 50,
  },

  summaryLabel: {
    color: Theme.textSecondary,
    fontSize: 18,
    lineHeight: 24,
  },

  toothContainer: {
    width: 92,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 46,
    backgroundColor: Theme.journeyPurple,
  },

  sectionTitle: {
    marginTop: 24,
    color: Theme.text,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
  },

  patientList: {
    marginTop: 16,
    paddingHorizontal: 8,
  },
});
