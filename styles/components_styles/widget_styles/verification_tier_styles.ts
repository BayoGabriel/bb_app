import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

// Styles for the TierVerification component
export const verification_tier_styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: COLORS.paleGray,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 20,
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
  },

  verificationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  verificationText: {
    fontWeight: '400',
    fontSize: SIZES.miniSmall,
    color: COLORS.steelBlue,
  },

  upgraderWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  upgraderText: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '600',
    color: COLORS.Primary,
  },

  upgraderIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  BannerWithIconContainerStyle: {
    backgroundColor: COLORS.skyFrost,
    borderRadius: 8,
  },

  titleStyle: {
    fontSize: SIZES.xlSmall,
    color: COLORS.lightBlack,
    fontWeight: '500',
    textTransform: 'none',
    lineHeight: 18,
  },
});
