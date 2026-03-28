import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_successful_modal_styles = StyleSheet.create({
  modalContainer: { margin: 0 },

  componentStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 0,
  },

  titleStyle: {
    fontSize: SIZES.xLarge,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  textStyle: {
    fontSize: SIZES.medium,
    fontWeight: '400',
    color: COLORS.greyLigthText,
  },

  buttonStyle: {
    backgroundColor: COLORS.primaryBlack,
  },
});
