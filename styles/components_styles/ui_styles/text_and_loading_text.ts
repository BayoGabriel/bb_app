import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { ScaledSheet } from "react-native-size-matters";

export const text_and_loading_text_style = ScaledSheet.create({
  container: { flexDirection: "column", alignItems: "flex-start" },

  firstTextStyle: {
    fontSize: SIZES.small,
    fontWeight: "400",
    color: COLORS.greyBlue,
  },

  containerWrapper: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  secondTextStyle: {
    fontSize: SIZES.minMaxLarge,
    fontWeight: "700",
    color: COLORS.white,
  },
});
