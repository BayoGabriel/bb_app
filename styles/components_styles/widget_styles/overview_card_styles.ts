import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const overview_card_styles = ScaledSheet.create({
  virtualContainer: {
    width: '100%',
    height: '100%',
  },
  container: {
    // height: 210,
    // backgroundColor: COLORS.lightPreviewBg,
    backgroundColor: COLORS.white,
  },

  bodyBGContent: {
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  },

  contentContainer: {
    gap: 0,
    // justifyContent: "space-between",
  },

  childrenWrapper: {
    flex: 1,
    justifyContent: 'space-between',
    // backgroundColor: "red",
  },

  childrenWrapperTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  detailsStyle: {
    gap: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // paddingBottom: 13
  },

  firstTextIncomeStyle: {
    color: COLORS.greyBlue,
    fontSize: SIZES.small,
    fontWeight: '400',
  },

  secondTextIncomeStyle: {
    color: COLORS.primaryBlack,
    fontSize: SIZES.medium,
    fontWeight: '500',
  },

  switchScanImage: {
    height: '24@ms',
    width: '24@ms',
    resizeMode: 'contain',
  },

  secondTextStyle: {
    fontSize: SIZES.xlmxmLarge,
    color: COLORS.midnightBlue,
    fontWeight: '700',
    // marginTop: -15,
  },
});
