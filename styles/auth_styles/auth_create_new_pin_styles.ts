import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const auth_create_new_pin_styles = ScaledSheet.create({
  container: {
    paddingVertical: '30@ms',
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: '20@ms',
  },

  containerWrapper: {
    gap: '90@ms',
  },

  text: {
    fontSize: SIZES.lxLarge,
  },

  tempStylePinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  tempStylePin: {
    justifyContent: 'center',
    alignItems: 'center',
    top: '0@ms',
    gap: '8@ms',
  },

  top: {
    gap: '35@ms',
  },

  topSectionChecker: {
    gap: '15@ms',
  },

  titleStyle: {
    fontSize: SIZES.lxLarge,
  },

  desciptionTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.medium,
    fontWeight: '400',
    lineHeight: '22@ms',
  },

  otpContainer: {
    // marginTop: 20,
    gap: '7@ms',
  },

  optContainerStyle: {
    justifyContent: 'center',
  },

  confirmPinStyle: {
    color: COLORS.lightBlack,
    fontWeight: '400',
    lineHeight: '22@ms',
    fontSize: SIZES.miniSmall,
    // marginBottom: 20
  },

  bottomContainer: {
    marginBottom: '20@ms',
  },
});

export default auth_create_new_pin_styles;
