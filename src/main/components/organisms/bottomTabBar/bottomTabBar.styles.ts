import { StyleSheet } from "react-native";

import { Theme } from "@/common";

export const styles = StyleSheet.create({
    container: {
        height: 109,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: Theme.background,
        borderTopWidth: 1,
        borderColor: Theme.journeyAbandonment,
    },

});
