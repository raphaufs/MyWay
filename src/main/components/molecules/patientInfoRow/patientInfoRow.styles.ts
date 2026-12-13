import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
  },

  information: {
    flex: 1,
    marginLeft: 12,
  },

  label: {
    color: Theme.lightText,
    fontSize: 14,
    lineHeight: 19,
  },

  value: {
    color: Theme.text,
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 26,
  },
});
