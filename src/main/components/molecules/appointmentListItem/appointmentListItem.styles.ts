import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 85,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Theme.searchBackground,
  },

  pressed: {
    opacity: 0.7,
  },

  time: {
    width: 66,
    color: Theme.primary,
    fontSize: 16,
    lineHeight: 22,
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

  procedure: {
    marginTop: 2,
    color: Theme.lightText,
    fontSize: 16,
    lineHeight: 22,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },

  editButton: {
    marginRight: 8,
    padding: 8,
    borderRadius: 999,
    backgroundColor: Theme.searchBackground,
  },

  statusContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 32,
    height: 32,
    marginRight: 8,
  },

  completedStatus: {
    color: Theme.journeyGreen,
  },

  lockedStatus: {
    color: Theme.lightText,
  },

  chevron: {
    color: Theme.text,
  },
});
