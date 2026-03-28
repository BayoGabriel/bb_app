import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const text_banner_styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: COLORS.pastelGreen,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
  },
  containerJustityOff: {
    padding: 10,
    backgroundColor: COLORS.pastelGreen,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
  },

  titleStyle: {
    fontSize: SIZES.small,
    color: COLORS.Primary,
    fontWeight: '500',
  },

  zeroStyle: {
    backgroundColor: COLORS.Primary,
    padding: 4,
    paddingHorizontal: 6,
    borderRadius: 12,
  },

  descriptionStyle: {
    fontSize: SIZES.xSmall,
    color: COLORS.white,
    fontWeight: '500',
  },
});
