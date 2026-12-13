import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  trigger: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    alignItems: "flex-end",
    paddingTop: 76,
    paddingRight: 20,
    backgroundColor: "rgba(0, 0, 0, 0.08)",
  },
  menu: {
    minWidth: 184,
    overflow: "hidden",
    borderRadius: 12,
    backgroundColor: Theme.background,
    elevation: 6,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  option: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
  },
  optionText: { color: Theme.text, fontSize: 16, fontWeight: "600" },
});
