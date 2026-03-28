import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const business_rename_management_styles = StyleSheet.create({
  searchContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    borderRadius: 16,
    paddingHorizontal: 12,
    marginTop: 16,
  },

  searchSvg: {
    backgroundColor: COLORS.darkWhite,
    borderRadius: 23,
    paddingVertical: 3,
    paddingHorizontal: 10,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },

  inputStyle: {
    fontSize: SIZES.medium,
    paddingVertical: 8,
    fontWeight: '400',
    flexGrow: 1,
  },

  lowerContent: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    width: '100%',
  },
  iconContainer: {
    width: 80,
    height: 80,
  },
});
