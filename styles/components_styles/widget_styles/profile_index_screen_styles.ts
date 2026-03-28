import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const profile_index_screen_style = ScaledSheet.create({
  itemStyle: {
    paddingBottom: 100,
  },

  listItemStyleComponent: {
    gap: 20,
    marginBottom: 20,
  },

  subListItemStyleComponent: {
    backgroundColor: COLORS.white,
    borderRadius: 26,
    paddingVertical: 31,
    paddingHorizontal: 20,
  },

  listItemStyleText: {
    color: COLORS.lightBlack,
    fontSize: SIZES.small,
    fontWeight: '500',
  },

  listItemStyle: {
    paddingVertical: 8,
    gap: 20,
  },

  container: {
    paddingHorizontal: 15,
    paddingVertical: 22,
    alignItems: 'center',
    gap: 30,
  },

  titleStyle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.lxLarge,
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
  spinnerStyle: { width: '100@ms', height: '100@ms' },
  profileImageIcon: {
    width: '100%',
    height: '100%',
    borderRadius: 200,
  },
  rowSectionContainer: {
    gap: 10,
  },
  rowHeadingStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: 400,
    color: COLORS.lightBlack,
  },

  imageStyleWrapper: {
    width: Platform.OS === 'ios' ? '70@ms' : '60@ms',
    height: Platform.OS === 'ios' ? '70@ms' : '60@ms',
    borderRadius: 200,
  },
  rowLabelContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 20,
  },
});
