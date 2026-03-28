import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_keyboard_input_styles = StyleSheet.create({
  inputRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  nairaStyle: {
    margin: 0,
    padding: 0,
    fontSize: SIZES.maxLarge,
    marginTop: -9,
    color: COLORS.midnightBlue,
  },
  input: {
    marginBottom: 5,
    paddingHorizontal: 3,
    fontSize: SIZES.maxLarge,
    fontWeight: '700',
  },

  unselectedInputColor: {
    color: COLORS.inputDefaultColor,
  },

  selectedInputColor: {
    color: COLORS.midnightBlue,
  },

  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  otpContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: COLORS.darkWhite,
    borderRadius: 10,
  },

  desciptionTitle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: 22
  },
});
