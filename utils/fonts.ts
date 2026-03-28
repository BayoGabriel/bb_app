/**
 * Typography
 *
 * This decription the predefined fonts size on the figma file
 */

import { SIZES } from '@/constants/font_size';

const fonts = {
  /**
   * Headings
   */
  heading1: {
    fontSize: SIZES.xxxlLarge,
    // //lineHeight: "150%",
    fontWeight: '600',
  },
  heading2: {
    fontSize: SIZES.xxMaxLarge,
    fontWeight: '600',
  },
  heading3: {
    fontSize: SIZES.maxLarge,
    fontWeight: '600',
  },
  heading4: {
    fontSize: SIZES.xxLarge,
    fontWeight: '600',
  },
  heading5: {
    fontSize: SIZES.xLarge,
    fontWeight: '600',
  },

  heading6: {
    fontSize: SIZES.large,
    fontWeight: '600',
  },

  /**
   * Body
   */
  largeTextBold: {
    fontSize: SIZES.large,
    fontWeight: '700',
  },

  largeTextSemiBold: {
    fontSize: SIZES.large,
    fontWeight: '600',
  },

  largeTextMedium: {
    fontSize: SIZES.large,
    fontWeight: '500',
  },

  largeTextRegular: {
    fontSize: SIZES.large,
    fontWeight: '400',
  },

  mediumTextBold: {
    fontSize: SIZES.xmedium,
    fontWeight: '700',
  },
  mediumTextSemiBold: {
    fontSize: SIZES.xmedium,
    fontWeight: '600',
  },
  mediumTextMedium: {
    fontSize: SIZES.xmedium,
    fontWeight: '500',
  },
  mediumTextRegular: {
    fontSize: SIZES.xmedium,
    fontWeight: '400',
  },

  normalTextBold: {
    fontSize: SIZES.xmedium,
    fontWeight: '700',
  },
  normalTextSemiBold: {
    fontSize: SIZES.xmedium,
    fontWeight: '600',
  },
  normalTextMedium: {
    fontSize: SIZES.xmedium,
    fontWeight: '500',
  },
  normalTextRegular: {
    fontSize: SIZES.xmedium,
    fontWeight: '400',
  },

  smallTextBold: {
    fontSize: SIZES.miniSmall,
    fontWeight: '700',
  },
  smallTextSemiBold: {
    fontSize: SIZES.miniSmall,
    fontWeight: '600',
  },
  smallTextMedium: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
  },
  smallTextRegular: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },

  smallerTextBold: {
    fontSize: SIZES.small,
    fontWeight: '700',
  },
  smallerTextSemiBold: {
    fontSize: SIZES.small,
    fontWeight: '600',
  },
  smallerTextMedium: {
    fontSize: SIZES.small,
    fontWeight: '500',
  },
  smallerTextRegular: {
    fontSize: SIZES.small,
    fontWeight: '600',
  },
};

export default fonts;
