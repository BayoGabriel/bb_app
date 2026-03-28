import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const single_account_styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.Secondary,
    padding: 10,
    borderRadius: 15,
    marginBottom: SIZES.nutralSize,
  },
  firstTextStyle: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
    textAlign: 'center',
  },

  firstTextStyleBold: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.midnightBlue,
    textAlign: 'center',
  },

  line: {
    backgroundColor: 'black',
    height: '80%',
    width: 1,
  },
  secondTextStyle: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '500',
    color: COLORS.primaryBlack,
    textAlign: 'left',
  },
  iconContainer: {
    width: 20,
    height: 20,
  },
  inputStyle: {
    width: '100%',
    backgroundColor: COLORS.inputColor,
    borderRadius: 15,
  },

  editContainer: {
    position: 'relative',
  },

  editContainer_margin: { marginBottom: 20 },
});
