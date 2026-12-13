import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 64,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 32,
    backgroundColor: Theme.journeyPurple,
  },

  input: {
    flex: 1,
    height: "100%",
    marginHorizontal: 14,
    paddingVertical: 0,
    color: Theme.text,
    fontSize: 16,
  },

  pressed: {
    opacity: 0.6,
  },
});
