import { StyleSheet } from "react-native";
import { Theme } from "@/common";

export const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end", padding: 20, backgroundColor: "rgba(0, 0, 0, 0.35)" },
  modal: { overflow: "hidden", padding: 18, borderRadius: 18, backgroundColor: Theme.background },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  title: { flex: 1, marginRight: 12, color: Theme.text, fontSize: 20, fontWeight: "600" },
  option: { minHeight: 50, flexDirection: "row", alignItems: "center", paddingHorizontal: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Theme.journeyAbandonment },
  optionPressed: { backgroundColor: Theme.journeyPurple },
  optionText: { flex: 1, minWidth: 0, marginRight: 8, color: Theme.text, fontSize: 16 },
});
