import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 74,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Theme.background,
  },

  pressed: {
    opacity: 0.7,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  avatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.journeyPurple,
  },

  avatarText: {
    color: Theme.primary,
    fontSize: 16,
    fontWeight: "600",
  },

  information: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    color: Theme.text,
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },

  phone: {
    color: Theme.lightText,
    fontSize: 16,
    lineHeight: 22,
  },

  chevron: {
    marginLeft: 12,
    color: Theme.text,
  },
});
