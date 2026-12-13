import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Theme.background,
  },

  header: {
    height: 88,
    paddingTop: 24,
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    color: Theme.text,
    fontSize: 20,
    fontWeight: "600",
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  summaryCard: {
    minHeight: 92,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CAC4D0",
    borderRadius: 8,
  },

  summaryInformation: {
    flex: 1,
    marginLeft: 14,
  },

  summaryTitle: {
    color: Theme.text,
    fontSize: 16,
    fontWeight: "600",
  },

  summaryDescription: {
    marginTop: 3,
    color: Theme.lightText,
    fontSize: 16,
  },

  date: {
    alignSelf: "flex-start",
    marginTop: 18,
    color: Theme.lightText,
    fontSize: 16,
  },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 14,
    color: Theme.text,
    fontSize: 18,
    fontWeight: "600",
  },

  editor: {
    height: 320,
    borderWidth: 1,
    borderColor: "#CAC4D0",
    borderRadius: 8,
    overflow: "hidden",
  },

  toolbar: {
    height: 60,
    paddingHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: Theme.text,
  },

  bold: {
    fontSize: 30,
    fontWeight: "700",
  },

  italic: {
    fontSize: 30,
    fontStyle: "italic",
  },

  underline: {
    fontSize: 30,
    textDecorationLine: "underline",
  },

  notesInput: {
    flex: 1,
    padding: 6,
    color: Theme.text,
    fontSize: 16,
    lineHeight: 22,
  },

  attachments: {
    minHeight: 91,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 28,
  },

  attachmentContainer: {
    width: 107,
    height: 91,
  },

  attachment: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },

  attachmentPlaceholder: {
    width: "100%",
    height: "100%",
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: "rgba(94, 96, 206, 0.12)",
  },

  attachmentPlaceholderText: {
    marginTop: 6,
    color: Theme.text,
    fontSize: 10,
    textAlign: "center",
  },

  removeAttachment: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.55)",
  },

  uploadArea: {
    height: 84,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Theme.secondary,
  },

  uploadTitle: {
    color: Theme.primary,
    fontSize: 18,
  },

  uploadDescription: {
    marginTop: 4,
    color: Theme.text,
    fontSize: 16,
  },

  primaryButton: {
    height: 48,
    marginHorizontal: 8,
    marginTop: 14,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 24,
    backgroundColor: Theme.primary,
  },

  advanceButton: {
    marginTop: 16,
  },

  primaryButtonText: {
    color: Theme.textSecondary,
    fontSize: 16,
  },

  dropdownOverlay: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    backgroundColor: "rgba(0,0,0,0.15)",
    paddingTop: 90,
    paddingRight: 18,
  },

  dropdownMenu: {
    width: 250,
    borderRadius: 12,
    backgroundColor: Theme.background,
    overflow: "hidden",
  },

  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  dropdownOptionText: {
    color: Theme.text,
    fontSize: 16,
  },

  confirmOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.28)",
    paddingHorizontal: 24,
  },

  confirmModal: {
    width: "100%",
    padding: 20,
    borderRadius: 16,
    backgroundColor: Theme.background,
  },

  confirmTitle: {
    marginBottom: 18,
    color: Theme.text,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },

  confirmActions: {
    gap: 12,
  },

  confirmPrimaryButton: {
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.primary,
  },

  confirmPrimaryText: {
    color: Theme.textSecondary,
    fontSize: 16,
    fontWeight: "600",
  },

  confirmCancelButton: {
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#D32F2F",
  },

  confirmCancelText: {
    color: Theme.textSecondary,
    fontSize: 16,
    fontWeight: "600",
  },

  pressed: {
    opacity: 0.75,
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Theme.background,
  },

  notFoundBack: {
    position: "absolute",
    top: 48,
    left: 20,
  },

  notFoundText: {
    color: Theme.text,
    fontSize: 18,
  },
});
