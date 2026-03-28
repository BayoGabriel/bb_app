import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_input_styles = StyleSheet.create({
  inputContainerStyle: {
    backgroundColor: COLORS.Secondary,
    width: '100%',
    paddingLeft: 10,
    borderColor: COLORS.Secondary,
    borderWidth: 0.17,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    paddingRight: 20,
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '20%',
    gap: 10,
  },

  leftIconState: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  leftIconStateText: {
    fontSize: SIZES.medium,
    fontWeight: '400',
    lineHeight: 19.36,
    color: COLORS.lightBlack,
  },

  rightContainer: {
    width: '80%',
    borderRadius: 10,
    justifyContent: 'center',
  },

  inputStyle: {
    fontSize: SIZES.large,
    width: '100%',
    paddingVertical: 5,
    fontWeight: '600',
    // paddingLeft: 10
  },

  phoneStyle: {
    width: 22,
    height: 22,
  },
  verticalStyle: {
    height: 34,
    width: 2,
    backgroundColor: COLORS.brandDarkColorWinner,
  },
});
