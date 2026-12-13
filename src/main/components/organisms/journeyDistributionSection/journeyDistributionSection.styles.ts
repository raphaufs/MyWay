import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },
  legend: {
    flex: 1,
    marginLeft: 8,
  },
  legendItem: {
    minHeight: 43,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  legendDot: {
    width: 15,
    height: 15,
    marginTop: 3,
    marginRight: 10,
    borderRadius: 8,
  },
  legendContent: {
    flex: 1,
    minWidth: 0,
  },
  legendTitle: {
    color: Theme.text,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "600",
  },
  legendValue: {
    color: Theme.lightText,
    fontSize: 14,
    lineHeight: 18,
  },
});
