import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: 24,
  },

  navigation: {
    minHeight: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  monthContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  month: {
    color: Theme.text,
    fontSize: 24,
    lineHeight: 32,
  },

  icon: {
    color: Theme.text,
  },

  week: {
    marginTop: 12,
    flexDirection: "row",
  },

  day: {
    flex: 1,
    alignItems: "center",
  },

  weekday: {
    color: Theme.text,
    fontSize: 18,
    lineHeight: 25,
  },

  dateContainer: {
    width: 46,
    height: 41,
    marginTop: 4,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
  },

  selectedDateContainer: {
    backgroundColor: Theme.secondary,
  },

  date: {
    color: Theme.text,
    fontSize: 30,
    lineHeight: 38,
  },

  indicator: {
    width: 7,
    height: 7,
    marginTop: 2,
    borderRadius: 4,
    backgroundColor: "transparent",
  },

  activeIndicator: {
    backgroundColor: Theme.secondary,
  },

  monthCalendar: {
    marginTop: 12,
  },

  monthWeekdays: {
    flexDirection: "row",
  },

  monthWeekday: {
    flex: 1,
    color: Theme.text,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },

  monthGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  monthDay: {
    width: "14.285714%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },

  monthDateContainer: {
    width: 36,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  monthDate: {
    color: Theme.text,
    fontSize: 17,
    lineHeight: 22,
  },

  monthIndicator: {
    width: 5,
    height: 5,
    marginTop: 1,
    borderRadius: 3,
    backgroundColor: "transparent",
  },
});
