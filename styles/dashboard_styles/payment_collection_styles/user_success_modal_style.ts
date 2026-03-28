import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { StyleSheet } from "react-native";

export const user_success_style = StyleSheet.create({
    ComponentStyle: {
    paddingHorizontal: 20,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '90%'
  },

  firstRow: {
    alignItems: 'center'
  },

  iconStyle: {
    width: 100,
    height: 100
  },

  exportIconStyle: {
    width: 10,
    height: 10
  },
  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10
  },
  amountStyle: {
    textAlign: 'center',
    fontSize: SIZES.xxLarge,
    fontWeight: '600',
    color: COLORS.steelBlue
  },
  desciptionStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400'
  },

  secondRow: {
    marginTop: 10,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5
  },

  secondInnerRowTitleStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
    gap: 10
  }
})