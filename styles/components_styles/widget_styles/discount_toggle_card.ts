import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const discount_toggle_card = StyleSheet.create({
  containers: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
  },

  containersController: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  containersControllerImage: {
    width: 20,
    height: 20,
  },

  containersControllerTitle: {
    fontSize: SIZES.xlSmall,
    fontWeight: '400',
    // lineHeight: 20,
    color: COLORS.closingSimpleColor,
  },
});
