import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_double_edge = StyleSheet.create({
  contactRapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.snowWhite,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
  },

  rapperState: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  rapperStateImage: {
    width: 16,
    height: 16,
  },

  rapperStateText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.Primary,
  },
});
