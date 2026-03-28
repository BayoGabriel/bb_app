import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const currency_switcher_styles = ScaledSheet.create({
  leftIconStyle: {
    width: '20@ms',
    height: '20@ms',
    borderRadius: 10,
  },

  switchContainerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: COLORS.buttonFaintBGColor,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 20,
  },

  currenyStyleWrapperSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  currenyStyleWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '22@ms',
    height: '20@ms',
  },

  currenyStyle: {
    width: 16,
    height: 16,
  },

  boldBalanceTitleStyle: {
    color: COLORS.greyBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },

  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
