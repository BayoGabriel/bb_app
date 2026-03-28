import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const balance_currency_component_styles = ScaledSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '12@ms',
    backgroundColor: COLORS.frostWhiteBg,
    borderRadius: '20@ms',
    paddingHorizontal: '4@ms',
    paddingVertical: '4@ms',
  },

  switchDetailsTextContainer: {
    backgroundColor: COLORS.currencyBg,
    width: '20@ms',
    height: '20@ms',
    borderRadius: '10@ms',
    alignItems: 'center',
    justifyContent: 'center',
  },

  switchDetailsText: {
    fontSize: SIZES.xlSmall,
    fontWeight: '500',
    // lineHeight: '15@s',
    color: COLORS.white,
    textAlign: 'center',
  },

  switchDetailsTitleText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.black,
  },

  currencyWrapper: {
    backgroundColor: COLORS.white,
    paddingHorizontal: '8@ms',
    paddingVertical: '3@ms',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '4@ms',
    borderRadius: '16@ms',
  },

  balanceStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },

  balanceStyleAmount: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },

  currencyFigure: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '16@ms',
  },
});
