import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { ScaledSheet } from "react-native-size-matters";

export const support_center_styles = ScaledSheet.create({
  parent: {
    // flex: 1,
    width: "100%",
    backgroundColor: COLORS.white,
    // pa
  },

  appStyle: {
    paddingHorizontal: "20@s",
  },

  flatContainer: {
    backgroundColor: COLORS.silverCloud,
    paddingHorizontal: "20@s",
  },

  flatInnerContainer: { gap: "10@s", marginBottom: "30@s" },

  badgeContainer: {
    backgroundColor: COLORS.silverCloud,
    padding: 4,
    width: "55%",
    borderRadius: "20@s",
    marginBottom: "10@s",
  },

  badgeTitle: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
  },

  bottomContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: "20@s",
    backgroundColor: COLORS.white,
    padding: "20@s",
    borderRadius: "16@s",
  },

  itemContainer: {
    marginTop: "20@s",
    width: "100%",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    padding: "14@s",
    borderRadius: "16@s",
  },
  mainItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: "10@s",
  },
  trailingContainer: {
    justifyContent: "center",
  },

  trailingContainerChat: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "9@ms",
    backgroundColor: COLORS?.cloudyWhite,
    paddingHorizontal: "11@ms",
    borderRadius: 16,
  },

  icon: {
    width: "36@s",
    height: "36@s",
    resizeMode: "contain",
  },
  title: {
    fontSize: SIZES.miniSmall,
  },
  subTitle: {
    fontSize: SIZES.xlSmall,
    color: COLORS.lightBlack,
    fontWeight: "400",
  },

  trailingContainerTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: "500",
    color: COLORS?.lightBlack,
  },

  badge: {
    backgroundColor: COLORS.Primary,
    justifyContent: "center",
    alignItems: "center",
    width: "auto",
    paddingHorizontal: 4,
  },
});