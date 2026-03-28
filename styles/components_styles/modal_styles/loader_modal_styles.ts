import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform, StyleSheet } from 'react-native';

export const loader_modal_styles = StyleSheet.create({
  ComponentStyleWrapper: {
    paddingHorizontal: 13,
    height: '84%',
  },

  loaderContainer: {
    alignItems: 'center',
    // justifyContent: 'center',
    gap: 5,
    height: '100%',
    position: 'relative',
  },

  animateStyle: {
    width: Platform.OS === 'ios' ? 70 : 60,
    height: Platform.OS === 'ios' ? 70 : 60,
  },

  loaderLowerContainer: {
    position: 'absolute',
    bottom: '5%',
  },

  loaderTextStyles: {
    fontSize: SIZES.medium,
    color: COLORS.midnightBlue,
    // lineHeight: 28,
    fontWeight: '600',
    marginBottom: 13,
  },
});
