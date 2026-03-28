import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const logout_app_ui_styles = StyleSheet.create({
  listItemStyle: {
    paddingVertical: 15,
    backgroundColor: COLORS.pureParlColor,
    borderRadius: 15,
  },

  logoutText: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.perlRed,
    alignSelf: 'center',
  },

  loadingSpinner: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },

  spinnerStyle: { width: 100, height: 100 },
});
