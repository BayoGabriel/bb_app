import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const global_styles = ScaledSheet.create({
  row: {
    flexDirection: 'row',
  },

  height: {
    height: '40@ms',
  },

  normalPaddingHorizontal: {
    paddingHorizontal: '20@ms',
  },

  LoginPinContainer: {
    paddingVertical: '5@ms',
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    paddingHorizontal: '20@ms',
    paddingTop: '5@ms',
  },

  LoginPinContainer_add: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    paddingHorizontal: '20@ms',
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ButtonRow: {
    flexDirection: 'row',
    width: '48%',
    gap: '10@ms',
  },

  rowSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  rowAlignCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  width80: {
    width: '80%',
  },

  width: {
    width: '100%',
  },

  marginTop5: {
    marginTop: '5@ms',
  },
  marginTop10: {
    marginTop: '10@ms',
  },
  marginTop20: {
    marginTop: '20@ms',
  },
  marginTop30: {
    marginTop: '30@ms',
  },

  spacingBottom: {
    marginBottom: '20@ms',
  },

  marginBottom10: {
    marginBottom: '10@ms',
  },

  textContainer: {
    alignItems: 'flex-end',
    width: '100%',
  },

  marginBottom5: {
    marginBottom: '5@ms',
  },

  marginBottom1000More: {
    marginBottom: '10@ms',
  },

  marginBottom20: {
    marginBottom: '20@ms',
  },

  marginVertical10: {
    marginVertical: '10@ms',
  },

  marginVertical20: {
    marginVertical: '20@ms',
  },

  marginBottom30: {
    marginBottom: '30@ms',
  },

  marginHorizontal20: {
    marginBottom: '20@ms',
  },

  // VERTICAL SPACING
  spacing10Vertical: {
    marginVertical: '10@ms',
  },

  textAlignStyle: {
    textAlign: 'center',
  },

  textCenter: {
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    position: 'absolute',
    bottom: '2%',
  },

  // Text
  titleText: {
    color: COLORS.deepIndigo,
    fontSize: SIZES.medium,
    fontWeight: '500',
    // lineHeight: '22@ms'
  },

  advTitleText: {
    color: COLORS.midnightBlue,
    fontSize: SIZES.large,
    fontWeight: '600',
    // lineHeight: '24.2@ms'
  },

  descriptionTextSoft: {
    color: COLORS.lightBlack,
    fontSize: SIZES.small,
    fontWeight: '400',
    // lineHeight: '22@ms'
  },

  descriptionText: {
    color: COLORS.lightBlack,
    fontSize: SIZES.small,
    fontWeight: '600',
    // lineHeight: '22@ms'
  },

  descriptionTextState: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    // lineHeight: '22@ms'
  },

  imageSizeStyle: {
    width: '60@ms',
    height: '60@ms',
  },
  imageMSizeStyle: {
    width: '30@ms',
    height: '30@ms',
  },

  Nigeria_Cost: {
    width: SIZES.nutralSize,
    height: SIZES.xSmall,
    marginRight: 3,
  },

  Central_bank: {
    width: SIZES.nutralLarge,
    height: SIZES.xSmall,
    marginLeft: 3,
    resizeMode: 'contain',
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
    top: '50@ms',
  },
  LoginPinButtonForgot: { marginBottom: '20@ms' },

  LoginPinButtonForgtText: {
    color: COLORS.Primary,
    textAlign: 'center',
  },

  LoginPinContainerViewInnerViewButtonText: {
    lineHeight: '16.94@ms',
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },

  LoginPinContainerViewInnerViewButton: {
    backgroundColor: COLORS.lightGrey,
    width: '125@ms',
    height: '30@ms',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    top: -10,
  },

  LoginPinConfirmPinStyle: {
    color: COLORS.lightBlack,
    fontWeight: '400',
    lineHeight: '22@ms',
    fontSize: SIZES.miniSmall,
  },

  LoginPinBottomPinScreen: { marginBottom: '15@ms' },

  LoginPinBoldLogoStyle: {
    alignItems: 'center',
  },

  LoginPinTopStyle: { alignItems: 'center', gap: 7 },

  LoginPinDumpyStyle: {
    alignItems: 'center',
    gap: '10@ms',
  },
});

export const spacingTop = {
  marginTop: '10@ms',
};
export const spacingTopDouble = {
  marginTop: '20@ms',
};

export const spacingBottom = {
  marginBottom: '10@ms',
};

export const innerSpacingVertical = {
  paddingVertical: '10@ms',
};

export const innerSpacingTop = {
  paddingTop: '10@ms',
};

export const innerSpacingBottom = {
  paddingBottom: '10@ms',
};

export const screenHorizontalLower = {
  paddingHorizontal: '10@ms',
};

export const screenHorizontal = {
  paddingHorizontal: '20@ms',
};

export const whiteBackground = {
  background: COLORS.white,
};

// Titles
export const descriptionText = {
  color: COLORS.lightBlack,
  fontSize: SIZES.miniSmall,
  fontWeight: '400',
  // lineHeight: '22@ms'
};

export default global_styles;
