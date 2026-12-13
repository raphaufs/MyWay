import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  content: {
    paddingVertical: 4,
  },

  emptyContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: Theme.lightText,
    fontSize: 14,
    textAlign: "center",
  },
});
