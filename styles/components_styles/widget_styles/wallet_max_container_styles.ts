import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const wallet_max_container_styles = StyleSheet.create({
  maxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },

  amountValueText: {
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '500',
  },

  max: {
    backgroundColor: COLORS.mintFrostColor,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  maxText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    lineHeight: 20,
  },
});
