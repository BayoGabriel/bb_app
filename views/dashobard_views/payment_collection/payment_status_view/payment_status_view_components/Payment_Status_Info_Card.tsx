import { View, Text, StyleSheet } from "react-native";
import React from "react";
import Text_And_Loading_Text from "@/components/ui/Text_And_Loading_Text";
import { Info_Indicator } from "@/assets";
import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";

const Payment_Status_Info_Card = () => {
  return (
    <View style={user_profile_styles.container}>
      <View style={user_profile_styles.sub}>
        <View style={user_profile_styles.icon}>
          <Info_Indicator size={44} />
        </View>
        <Text_And_Loading_Text
          firstText={`Payment Failed`}
          secondText={"Your payment could not be completed. "}
          firstTextStyle={user_profile_styles.firstText}
          secondTextStyle={user_profile_styles.secondText}
        />
      </View>
    </View>
  );
};

export default Payment_Status_Info_Card;

export const user_profile_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: SIZES.small,
    paddingHorizontal: SIZES.miniSmall,
    borderWidth: 1,
    borderRadius: SIZES.small,
    borderColor: COLORS.snowWhite,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  sub: {
    flexDirection: "row",
    alignItems: "center",
    gap: SIZES.majorSmall,
  },
  icon: {
    height: SIZES.maxLarge,
    width: SIZES.maxLarge,
  },
  icon2: {
    height: SIZES.large,
    width: SIZES.large,
  },
  firstText: {
    fontSize: SIZES.miniSmall,
    fontWeight: "500",
    color: COLORS.failedColor,
  },
  secondText: {
    fontSize: SIZES.small,
    fontWeight: "400",
    color: COLORS.steelBlue,
  },
  status: {
    fontSize: SIZES.small,
    fontWeight: "400",
    color: COLORS.greyLigthText,
    borderRadius: SIZES.medium,
    backgroundColor: COLORS.cloudyWhite,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});
