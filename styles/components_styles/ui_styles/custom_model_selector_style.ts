import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const custom_model_selector_styles = ScaledSheet.create({
  hspace: {
    backgroundColor: COLORS.inputColor,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 10,
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  failed: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },
  menuLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  leadingIcon: { width: 60, height: 60, resizeMode: 'contain' },
  trailingIcon: { width: 16, height: 16, resizeMode: 'contain' },
  submit: { width: 16, height: 20, resizeMode: 'contain' },
  rightIcon: { width: 12, height: 14, resizeMode: 'contain' },

  menuTitle: {
    fontSize: SIZES.miniSmall,
    // lineHeight: 20,
    // color: COLORS.midnightBlue,
    color: COLORS.lightBlack,
    fontWeight: '600',
  },

  submitText: {
    fontSize: SIZES.small,
    // lineHeight: 20,
    color: COLORS.BrandColor,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: SIZES.small,
    // lineHeight: 16,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
});
