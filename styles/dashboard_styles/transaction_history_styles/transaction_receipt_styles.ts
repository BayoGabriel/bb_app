import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const transaction_receipt_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 18,
  },

  containerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  containerTopLogo: {
    width: '100%',
    height: 40,
    objectFit: 'contain',
  },

  containerTopTitle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS?.lightBlack,
  },

  containerWrapper: {
    gap: 14,
  },

  containerBottom: {
    width: '100%',
  },

  containerBottomTop: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 3,
  },

  containerBottomTopTitle: {
    fontSize: SIZES.majorSmall,
    fontWeight: '400',
    color: COLORS?.lightBlack,
  },

  containerBottomTopDescription: {
    fontSize: SIZES.xSmall,
    fontWeight: '500',
    color: COLORS?.Primary,
  },

  containerBottomBottom: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    borderTopWidth: 0.908,
    borderStyle: 'dashed',
    borderTopColor: COLORS.brandDarkColorWinner,
  },

  containerBottomBottomTitle: {
    textAlign: 'center',
    fontSize: SIZES.majorSmall,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },
});
