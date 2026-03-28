import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform, StyleSheet } from 'react-native';

export const profile_logout_modal_builder = StyleSheet.create({
  itemStyle: {
    paddingBottom: 100,
  },

  listItemStyle: {
    paddingVertical: 8,
  },

  container: {
    paddingHorizontal: 15,
    alignItems: 'center',
    gap: 16,
    height: '95%',
    position: 'relative',
  },

  titleStyle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.large,
    fontWeight: '600',
    textAlign: 'center',
  },

  contentWrapper: {
    borderTopWidth: 1,
    borderColor: COLORS.paleGray,
    width: '100%',
    paddingHorizontal: 4,
    paddingTop: 27,
    paddingBottom: 10,
    alignItems: 'center',
  },

  contentTitle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.medium,
    fontWeight: '500',
    // lineHeight: 20
  },

  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 11,
    position: 'absolute',
    bottom: '13%',
  },

  cancelButton: {
    width: '45%',
    borderRadius: 30,
    backgroundColor: COLORS.heavenlyBlue,
  },

  OkButton: {
    width: '45%',
    borderRadius: 30,
    backgroundColor: COLORS.error,
  },

  loadingSpinner: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  spinnerStyle: { width: 100, height: 100 },
  profileImageIcon: {
    width: '100%',
    height: '100%',
    borderRadius: 200,
  },

  imageStyleWrapper: {
    width: Platform.OS === 'ios' ? 70 : 60,
    height: Platform.OS === 'ios' ? 70 : 60,
    borderRadius: 200,
  },
});
