import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Theme.primary,
  },

  content: {
    paddingBottom: 52,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    backgroundColor: Theme.background,
    overflow: "hidden",
  },

  patientInformation: {
    paddingHorizontal: 16,
  },

  emailNotifications: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginHorizontal: 18,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Theme.searchBackground,
  },

  emailNotificationsCopy: {
    flex: 1,
    gap: 4,
  },

  emailNotificationsTitle: {
    color: Theme.text,
    fontSize: 15,
    fontWeight: "600",
  },

  emailNotificationsDescription: {
    color: Theme.text,
    fontSize: 13,
    lineHeight: 18,
  },

  journey: {
    marginTop: 24,
    paddingHorizontal: 18,
  },

  emptyJourney: {
    color: Theme.lightText,
    fontSize: 16,
    textAlign: "center",
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.background,
  },

  notFoundBackButton: {
    position: "absolute",
    top: 48,
    left: 20,
  },

  notFoundText: {
    color: Theme.text,
    fontSize: 18,
  },
});
