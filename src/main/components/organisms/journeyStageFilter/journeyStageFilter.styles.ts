import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 16,
    borderWidth: 1,
    borderColor: Theme.journeyAbandonment,
    borderRadius: 16,
    backgroundColor: Theme.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: Theme.text,
    fontSize: 16,
    fontWeight: "600",
  },

  clear: {
    color: Theme.primary,
    fontSize: 14,
    fontWeight: "500",
  },

  options: {
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  option: {
    borderWidth: 2,
    borderColor: "transparent",
    borderRadius: 22,
  },

  selectedOption: {
    borderColor: Theme.primary,
  },
});
