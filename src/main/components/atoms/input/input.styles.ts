import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
    input: {
        width: "100%",
        height: 48,

        borderWidth: 1,
        borderColor: Theme.lightText,

        borderRadius: 8,

        paddingHorizontal: 16,

        backgroundColor: Theme.background,
    },
});