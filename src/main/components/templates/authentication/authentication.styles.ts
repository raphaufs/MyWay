import { StyleSheet } from "react-native";
import { Theme } from "@/common";

export const styles = StyleSheet.create({
  screen: { flex: 1, overflow: "hidden", backgroundColor: "#FBFAFF" },
  content: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingTop: 48, paddingBottom: 38 },
  topDecoration: { position: "absolute", top: -145, left: -145, width: 310, height: 310, borderWidth: 32, borderColor: "#F0ECFF", borderRadius: 155 },
  bottomDecoration: { position: "absolute", right: -155, bottom: -170, width: 330, height: 330, borderWidth: 32, borderColor: "#F0ECFF", borderRadius: 165 },
  brand: { alignItems: "center", marginBottom: 28 },
  logo: { width: 112, height: 82 },
  brandName: { marginTop: -4, marginBottom: 12, color: Theme.primary, fontSize: 48, lineHeight: 56, fontWeight: "700" },
  brandNameDark: { color: "#111936" },
  tagline: { color: "#5F6680", fontSize: 16, lineHeight: 23, textAlign: "center" },
  accountArea: { alignItems: "center", marginTop: 26 },
  accountText: { color: "#69708A", fontSize: 15 },
  createAccount: { marginTop: 8, color: Theme.primary, fontSize: 16, textDecorationLine: "underline" },
});
