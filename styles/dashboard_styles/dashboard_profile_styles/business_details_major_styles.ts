import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const manage_business_major_styles = StyleSheet.create({
  topProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: 70,
    height: 70,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
    marginHorizontal: 'auto',
    marginTop: SIZES.xLarge,
  },

  topAdvMajorProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: 40,
    height: 40,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
    marginHorizontal: 'auto',
    // marginTop: SIZES.xLarge,
  },

  topAdvLevelUpMajorLevelWorkProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: '100%',
    height: '100%',
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
    marginHorizontal: 'auto',
    // marginTop: SIZES.xLarge,
  },

  topAdvLevelMajorProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: 45,
    height: 45,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
    marginHorizontal: 'auto',
    // marginTop: SIZES.xLarge,
  },

  topAdvLevelUpMajorProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: 30,
    height: 30,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
    marginHorizontal: 'auto',
    // marginTop: SIZES.xLarge,
  },

  topAdvProfile: {
    backgroundColor: COLORS.lightPreviewBg,
    width: 50,
    height: 50,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.xxLarge,
  },

  profilePicText: { color: COLORS.RareBlue, fontSize: SIZES.xxLarge },

  // profilePicText: { color: COLORS.RareBlue, fontSize: SIZES.xxLarge },

  businessTextFirstName: {
    color: COLORS.midnightBlue,
    fontSize: SIZES.large,
    marginHorizontal: 'auto',
    fontWeight: '600',
  },

  profile_pic_text: {
    fontSize: SIZES.xSmall,
    color: COLORS.primaryBlue,
    fontWeight: '400',
    textAlign: 'center',
  },

  businessTextSecondName: {
    color: COLORS.greyBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    marginHorizontal: 'auto',
  },
});
