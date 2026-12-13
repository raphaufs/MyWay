import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },

  pressed: {
    opacity: 0.6,
  },

  indicator: {
    position: "absolute",
    right: 2,
    top: 2,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: Theme.primary,
  },
});
