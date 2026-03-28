import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const payment_details_card_styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: SIZES.small,
    borderRadius: SIZES.small,
    gap: SIZES.small,
    // marginBottom: 100
  },
  title: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  leftText: {
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },
  rightText: {
    fontSize: SIZES.miniSmall,
    color: COLORS.greyBlue,
    fontWeight: '500',
  },
});
