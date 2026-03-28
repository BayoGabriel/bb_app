import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform, StyleSheet } from 'react-native';

export const app_tab_styles = StyleSheet.create({
  container: {
    paddingHorizontal: 3,
    paddingVertical: 3,
    backgroundColor: COLORS.frostWhiteBg,
    borderRadius: 20,
    width: '100%',
    zIndex: 50000,
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },

  tooltip: {
    position: 'absolute',

    bottom: -30,
    right: 55,
  },

  content: {
    width: '50%',
    paddingVertical: 12,
    borderRadius: 16,
  },

  selectedContent: {
    backgroundColor: COLORS.steelBlue,
    borderRadius: 16,
  },

  contentText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    textAlign: 'center',
    color: COLORS.charcoalGray,
  },

  selectedContentText: {
    color: COLORS.white,
  },

  levelTextDecoratorCenter: {
    position: 'relative',
    width: Platform.OS === 'android' ? 75 : 120,
    height: Platform.OS === 'android' ? 24 : 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Primary,
    borderRadius: 4,
    marginLeft: 20,
  },

  levelTextDecoratorIcoCenter: {
    position: 'absolute',
    top: -14.6,
  },

  levelTextDecoratorText: {
    fontSize: SIZES.small,
    color: COLORS.white,
  },
});
