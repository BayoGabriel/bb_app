import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const text_card_styles = ScaledSheet.create({
  container: {
    borderRadius: 24,
    backgroundColor: COLORS.snowWhite,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '10@ms',
    paddingVertical: '15@ms',
  },

  detailsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '11@ms',
    width: '100%',
  },

  description: {
    gap: '2@ms',
    width: '100%',
  },

  descriptiontitle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.midnightBlue,
    // lineHeight: 16
  },

  descriptionAmount: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    // lineHeight: 16,
    color: COLORS.Primary,
  },

  descriptionChecker: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    color: COLORS.steelBlue,
    // lineHeight: 16
  },

  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: '17@ms',
    height: '17@ms',
  },

  imageContainer: {
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
