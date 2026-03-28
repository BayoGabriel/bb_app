import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_input_text_styles = StyleSheet.create({
  secondRow: {
    backgroundColor: COLORS.Secondary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    width: '100%',
    borderRadius: 20,
    gap: 4,
  },

  secondRowTitle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.greyLigthText,
    fontWeight: '400',
  },

  inputStyle: {
    fontSize: SIZES.medium,
    color: COLORS.steelBlue,
    // height: 40,
    width: '100%',
    fontWeight: '500',
  },

  inputsizeSmall: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },

  inputSizeLarge: {
    fontSize: SIZES.medium,
    color: COLORS.midnightBlue,
    fontWeight: '600',
  },
});
