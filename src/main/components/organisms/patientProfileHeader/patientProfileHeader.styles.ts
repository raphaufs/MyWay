import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    height: 310,
    backgroundColor: Theme.primary,
  },

  background: {
    height: 190,
    backgroundColor: Theme.primary,
  },

  backButton: {
    position: "absolute",
    top: 34,
    left: 20,
  },

  menuButton: {
    position: "absolute",
    top: 34,
    right: 20,
  },

  summary: {
    position: "absolute",
    top: 165,
    right: 0,
    left: 0,
    height: 145,
    paddingTop: 68,
    alignItems: "center",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: Theme.background,
  },

  avatar: {
    position: "absolute",
    top: 94,
    left: "50%",
    width: 132,
    height: 132,
    marginLeft: -66,
    borderWidth: 1,
    borderColor: Theme.primary,
    borderRadius: 36,
  },

  avatarFallback: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.journeyPurple,
  },

  avatarText: {
    color: Theme.primary,
    fontSize: 40,
    fontWeight: "600",
  },

  name: {
    color: Theme.text,
    fontSize: 24,
    lineHeight: 31,
  },

  phone: {
    marginTop: 6,
    color: Theme.lightText,
    fontSize: 16,
    lineHeight: 22,
  },
});
