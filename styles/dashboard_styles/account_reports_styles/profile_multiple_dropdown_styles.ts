import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const profile_multiple_dropdown_styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    backgroundColor: COLORS.Secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // height: 60,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 0.3,
    borderColor: COLORS.lightBlack,
  },

  contentWrapper: { gap: 4 },

  topTextStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.coolGray,
  },

  bottomTextStyle: {
    fontSize: SIZES.medium,
    fontWeight: '500',
    color: COLORS.deepIndigo,
  },

  iconContentWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
