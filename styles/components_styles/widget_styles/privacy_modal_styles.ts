import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const privacy_modal_styles = ScaledSheet.create({
  bodyContent_Container: {
    gap: '12@ms',
    marginBottom: 70,
  },

  bodyContent_Container_details: { gap: '8@ms' },

  bodyContent_Container_details_top: { gap: '12@ms' },

  bodyContent_Container_details_top_title: {
    flexDirection: 'row',
    gap: '4@ms',
  },

  bodyContent_Container_details_top_indicator: {
    fontSize: SIZES.miniSmall,
    fontWeight: '600',
    color: COLORS.midnightBlue,
  },

  bodyContent_Container_details_top_content: {
    fontSize: SIZES.miniSmall,
    color: COLORS.midnightBlue,
    fontWeight: '700',
  },

  bodyContent_Container_details_top_content_description: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.greyBlue,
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
    width: '4@s',
    height: '4@s',
    borderRadius: 2000,
    backgroundColor: COLORS.greyBlue,
    marginTop: 6,
  },

  bodyContent_Container_details_bottom_content: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },

  bodyContent_Container_details_bottom_content_major: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },

  extraction_image: {
    alignItems: 'center',
    gap: 29,
    paddingVertical: 29,
    paddingHorizontal: 10,
  },

  extraction_image_content: {},

  extraction_image_content_image: { width: 182, height: 170 },

  extraction_image_content_text: {},

  extraction_image_content_text_content: {
    textAlign: 'center',
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },

  termStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
    // lineHeight: '15.62@s',
    flexDirection: 'row',
    alignItems: 'center',
  },

  termStyleSelection: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.steelBlue,
    // lineHeight: '16.94@s',
    textAlign: 'center',
  },

  termStyleLink: {
    color: COLORS.Primary,
    // // lineHeight: '12.94@s'
  },

  termStyleLinkSelect: {
    color: COLORS.Primary,
    fontWeight: '500',
  },
});

export const privacy_first_layout_modal_styles = StyleSheet.create({
  ComponentStyle: {
    // flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 44,
  },

  allContent: {
    gap: 25,
  },

  top_container: { alignItems: 'center' },

  top_title: {
    fontSize: SIZES.xmedium,
    color: COLORS.midnightBlue,
    fontWeight: '700',
  },

  top_body_container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  title: {
    fontSize: SIZES.miniSmall,
    color: COLORS.midnightBlue,
    fontWeight: '700',
  },
});
