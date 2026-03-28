import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { StyleSheet } from "react-native";

export const success_screen_style = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white, 
        flexDirection: 'column', 
        justifyContent: "center", 
        alignItems: 'center',
        padding: SIZES.large,
        borderRadius: SIZES.small,
        gap: SIZES.small
    },
    title: {
        color: COLORS.primaryBlack,
        fontSize: SIZES.medium,
        fontWeight: 600,
    },
    title2: {
        color: COLORS.primaryBlack,
        fontSize: SIZES.miniSmall,
        fontWeight: 500,
    },
    flexColumn: {
        flexDirection: 'column',
        gap: SIZES.small,
        backgroundColor: COLORS.white,
        padding: SIZES.small,
        borderRadius: SIZES.small
    },
    bottomButton: {
        position: 'absolute',
        bottom: SIZES.small,
        left: SIZES.small,
        right: SIZES.small
    }
})