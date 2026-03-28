import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_test_input_field_styles = StyleSheet.create({
  secondRow: {
    backgroundColor: COLORS.inputColor,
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
    color: COLORS.black,
    // width: '100%',
    fontWeight: '500',
    flexGrow: 1,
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

  input_space: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // paddingHorizontal: 10,
    width: '100%',
  },

  input_space_button: {
    padding: 2,
  },
});
