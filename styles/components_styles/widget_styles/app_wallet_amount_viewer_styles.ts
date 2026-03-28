import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const app_wallet_amount_viewer_styles = ScaledSheet.create({
  secondRow: {
    width: '100%',
  },

  thirdInnerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
    backgroundColor: COLORS.pastelGreen,
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 16,
  },

  fourthInnerRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  secondInnerRowTitleStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
  },

  secondInnerRowDesciptionStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '500',
  },
});
