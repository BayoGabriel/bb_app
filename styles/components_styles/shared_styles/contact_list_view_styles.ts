import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const contact_list_view_styles = ScaledSheet.create({
  container: {
    backgroundColor: COLORS.darkWhite,
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 7,
  },

  inputContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingBottom: 14,
  },

  inputContent: {
    backgroundColor: COLORS.darkWhite,
    flexDirection: 'row',
    borderRadius: 24,
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    // paddingVertical: 10,
    height: Platform.OS === 'android' ? '40@ms' : '44@ms',
  },

  // inputContentIOS: {
  //   width: "100%",
  //   backgroundColor: COLORS.darkWhite,
  //   flexDirection: 'row',
  //   borderRadius: 24,
  //   alignItems: 'center',
  //   gap: 6,
  //   height:
  // },

  inputContentImage: {
    width: '24@ms',
    height: '24@ms',
  },

  inputContentInput: {
    flexGrow: 1,
    color: COLORS.midnightBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    height: Platform.OS === 'android' ? '38@ms' : '35@ms',
  },

  contact: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingVertical: 18,
    gap: 17,
  },

  contactTitle: {
    paddingHorizontal: 15,
  },

  contactTitleContent: {
    color: COLORS.steelBlue,
    fontSize: SIZES.medium,
    fontWeight: '600',
  },

  contactTitleNative: { height: '100%' },
});
