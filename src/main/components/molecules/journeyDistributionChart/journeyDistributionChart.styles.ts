import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  chart: {
    width: 190,
    height: 190,
    alignItems: "center",
    justifyContent: "center",
  },

  svg: {
    position: "absolute",
  },

  center: {
    width: 112,
    height: 112,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 56,
    backgroundColor: Theme.background,
  },

  total: {
    color: Theme.text,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "600",
  },

  label: {
    color: Theme.lightText,
    fontSize: 16,
  },
});
