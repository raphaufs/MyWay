import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    marginBottom: 14,
  },

  label: {
    marginBottom: 7,
    color: Theme.primary,
    fontSize: 16,
    lineHeight: 20,
  },

  field: {
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Theme.journeyAbandonment,
    borderRadius: 9,
    backgroundColor: Theme.background,
  },

  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    paddingHorizontal: 15,
    paddingVertical: 0,
    color: Theme.text,
    fontSize: 16,
  },

  display: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    justifyContent: "center",
    paddingLeft: 15,
    paddingRight: 10,
  },

  value: {
    color: Theme.text,
    fontSize: 16,
  },

  placeholder: {
    color: Theme.lightText,
  },

  icon: {
    marginRight: 13,
  },
});
