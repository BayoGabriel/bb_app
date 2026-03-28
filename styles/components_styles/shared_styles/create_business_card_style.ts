import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { StyleSheet } from "react-native";

export const create_business_styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: SIZES.xSmall,
    paddingVertical: SIZES.small,
    backgroundColor: COLORS.businessColor,
    borderRadius: SIZES.small,
    width: "100%",
    justifyContent: "space-between",
  },
  icon: {
    width: SIZES.xxxlLarge,
    height: SIZES.xxxlLarge,
    alignItems: "center",
    justifyContent: "center",
  },
  firstText: {
    fontSize: SIZES.miniSmall,
    fontWeight: "600",
    color: COLORS.greyBlue,
  },
  secondText: {
    fontSize: SIZES.small,
    fontWeight: "400",
    color: COLORS.greyBlue,
    width: "100%",
  },
});
