import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    minHeight: 100,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Theme.background,
    borderWidth: 1,
    borderColor: Theme.journeyAbandonment,
    borderRadius: 10,
  },

  iconContainer: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 38,
    backgroundColor: Theme.secondary,
  },

  content: {
    flex: 1,
    alignSelf: "stretch",
    justifyContent: "center",
    minWidth: 0,
    marginLeft: 12,
  },

  title: {
    color: Theme.text,
    fontSize: 24,
    lineHeight: 29,
    fontWeight: "600",
  },

  count: {
    color: Theme.text,
    fontSize: 34,
    lineHeight: 36,
    fontWeight: "400",
  },

  countLabel: {
    color: Theme.lightText,
    fontSize: 16,
    lineHeight: 18,
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 6,
  },

  actionText: {
    color: Theme.text,
    fontSize: 14,
    fontWeight: "600",
  },
});
