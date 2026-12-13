import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 48,
        paddingBottom: 109,
    },

    appointmentList: {
        flex: 1,
        marginTop: 8,
        marginHorizontal: -12,
    },

    addButton: {
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginTop: 12,
        borderRadius: 12,
        backgroundColor: "#5A05F8",
    },

    addButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },

});
