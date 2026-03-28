import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const recent_contact_styles = StyleSheet.create({
  container: {},
  clock: { width: 20, height: 20 },
  contentContainerStyle: {
    width: '90%',
    gap: 20,
    marginHorizontal: 'auto',
  },
  empty: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  labelStyle: {
    fontSize: SIZES.xlSmall,
  },

  emptyStateLabelStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.coolGray,
    fontWeight: 400,
    marginLeft: 15,
  },

  ImageStyle: { width: 40, height: 40, borderRadius: 25 },
});
