import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    minHeight: 72,
    flexDirection: "row",
  },

  timeline: {
    width: 48,
    alignItems: "center",
  },

  numberCircle: {
    width: 34,
    height: 34,
    borderWidth: 4,
    borderColor: Theme.text,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.background,
  },

  number: {
    color: Theme.text,
    fontSize: 16,
    fontWeight: "700",
  },

  completedCircle: {
    borderColor: Theme.primary,
  },

  connector: {
    flex: 1,
    width: 1,
    borderLeftWidth: 1,
    borderStyle: "dashed",
    borderColor: Theme.text,
  },

  card: {
    flex: 1,
    height: 60,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Theme.journeyAbandonment,
    borderRadius: 10,
    backgroundColor: Theme.background,
  },

  pressed: {
    opacity: 0.7,
  },

  information: {
    flex: 1,
    marginHorizontal: 10,
  },

  title: {
    color: Theme.text,
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 21,
  },

  description: {
    color: Theme.lightText,
    fontSize: 16,
    lineHeight: 21,
  },
});
