import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 54,
    paddingHorizontal: 8,
    paddingBottom: 109,
    backgroundColor: Theme.background,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 43,
    marginHorizontal: 11,
  },

  sectionTitle: {
    marginBottom: 28,
    color: Theme.text,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: "600",
  },

});
