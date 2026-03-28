import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const get_confirmation_container_styles = ScaledSheet.create({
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
  },

  description: {
    gap: '2@ms',
  },

  descriptiontitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
    // lineHeight: 16
  },

  descriptionAmount: {
    fontSize: SIZES.small,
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
    width: '24@ms',
    height: '24@ms',
  },

  imageContainer: {
    width: '42@ms',
    height: '42@ms',
    borderRadius: 14,
    backgroundColor: COLORS.pastelGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
