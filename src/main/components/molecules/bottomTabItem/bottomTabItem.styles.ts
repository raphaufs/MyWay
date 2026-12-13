import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  text: {
    marginTop: 4,
    color: Theme.text,
    fontSize: 16,
    lineHeight: 17,
    textAlign: "center",
  },
  activeText: {
    color: Theme.primary,
  },
});
