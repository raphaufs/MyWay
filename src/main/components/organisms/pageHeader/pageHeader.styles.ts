import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  header: {
    minHeight: 96,
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 28,
    paddingHorizontal: 20,
    backgroundColor: Theme.background,
  },
  title: {
    flex: 1,
    marginHorizontal: 8,
    color: Theme.text,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "600",
  },
  trailingPlaceholder: {
    width: 34,
  },
});
