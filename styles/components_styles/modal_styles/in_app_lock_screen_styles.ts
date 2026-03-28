import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const in_app_lock_screen_styles = ScaledSheet.create({
  container_nation: {
    height: '100%',
  },

  ComponentStyle: {
    height: '100%',
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  container: {
    paddingVertical: Platform.OS === 'android' ? '30@s' : '35@s',
    // flex: 1,
    height: '100%',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // justifyContent: 'space-between',
    paddingHorizontal: '25@s',
    position: 'relative',
  },

  containerWrapper: {
    gap: '20@vs',
    alignItems: 'center',
  },

  boldLogoStyle: {},

  topStyle: { alignItems: 'center', gap: '9@vs' },

  dumpyStyle: {
    alignItems: 'center',
    gap: '30@vs',
  },

  buttonForgot: { marginBottom: '20@vs' },

  tempStylePinContainerWrapper: {
    gap: '10@vs',
  },

  buttonForgtText: { color: COLORS.Primary, textAlign: 'center' },

  bottomState: {
    width: '100%',
    position: 'absolute',
    right: 0,
    bottom: Platform.OS === 'android' ? '20@s' : '25@s',
    paddingHorizontal: '25@s',
    // marginHorizontal: 30
  },

  confirmPinStyle: {
    color: COLORS.steelBlue,
    fontWeight: '600',
    //lineHeight: '29.05@s',
    fontSize: SIZES.large,
    marginTop: Platform.OS == 'ios' ? '-15%' : 0,
  },

  nameStyle: {
    marginVertical: '10@s',
  },
});
