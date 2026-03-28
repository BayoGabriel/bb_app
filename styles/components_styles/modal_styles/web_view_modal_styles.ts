import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Constants from 'expo-constants';
import { ScaledSheet } from 'react-native-size-matters';

export const web_view_modal_styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '5@ms',
    // paddingTop: '6@ms',
    paddingBottom: '44@ms',
    marginTop: Constants.statusBarHeight,
    // height: '100%'
  },

  allContent: {
    gap: '15@ms',
    flex: 1,
  },

  topAllContent: {
    gap: '8@ms',
  },

  title: {
    fontSize: SIZES.large,
    fontWeight: '600',
    color: COLORS.midnightBlue,
  },

  subTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },

  bodyContent: {
    gap: '10@ms',
  },

  contentTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.midnightBlue,
  },

  contentTitleAdvanced: {
    fontSize: SIZES.miniSmall,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  bodyContent_Container: {
    gap: '12@ms',
  },

  bodyContent_Container_details: { gap: '8@ms' },

  bodyContent_Container_details_top: { flexDirection: 'row', gap: '4@ms' },

  bodyContent_Container_details_top_indicator: {
    fontSize: SIZES.miniSmall,
    fontWeight: '600',
    color: COLORS.midnightBlue,
  },

  bodyContent_Container_details_top_content: {
    fontSize: SIZES.miniSmall,
    fontWeight: '600',
    color: COLORS.midnightBlue,
  },

  bodyContent_Container_details_bottom_wrapper: {
    paddingHorizontal: '9@ms',
    gap: '5@ms',
  },

  bodyContent_Container_details_bottom: {
    flexDirection: 'row',
    gap: '4@ms',
    alignItems: 'flex-start',
  },

  bodyContent_Container_details_bottom_circle: {
    width: '4@ms',
    height: '4@ms',
    borderRadius: 2000,
    backgroundColor: COLORS.midnightBlue,
    marginTop: 6,
  },

  bodyContent_Container_details_bottom_content: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.midnightBlue,
  },

  bodyContent_Container_details_bottom_content_major: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },
});
