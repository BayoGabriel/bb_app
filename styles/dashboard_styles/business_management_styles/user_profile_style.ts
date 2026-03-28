import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const user_profile_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: SIZES.small,
    paddingHorizontal: SIZES.miniSmall,
    borderWidth: 1,
    borderRadius: SIZES.small,
    borderColor: COLORS.snowWhite,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sub: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  icon_wrapper: {
    height: SIZES.maxLarge,
    width: SIZES.maxLarge,
    position: 'relative',
  },

  icon: {
    height: SIZES.maxLarge,
    width: SIZES.maxLarge,
  },

  details_wrapper: {
    flexDirection: 'row',
  },

  icon2: {
    height: SIZES.large,
    width: SIZES.large,
  },
  firstText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },
  secondText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.steelBlue,
  },
  status: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyLigthText,
    borderRadius: SIZES.medium,
    backgroundColor: COLORS.cloudyWhite,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});
