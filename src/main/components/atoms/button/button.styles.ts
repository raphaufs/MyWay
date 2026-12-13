import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 50,

        justifyContent: "center",
        alignItems: "center",

        borderRadius: 8,

        backgroundColor: Theme.primary,
    },

    disabled: {
        backgroundColor: Theme.searchBackground,
    },

    title: {
        color: Theme.textSecondary,
        fontSize: 16,
        fontWeight: "600",
    },
});