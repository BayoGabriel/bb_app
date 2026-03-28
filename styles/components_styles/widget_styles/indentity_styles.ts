import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const indentity_styles = ScaledSheet.create({
  main_container: {
    alignItems: 'center',
    gap: 15,
    backgroundColor: COLORS.white,
    paddingHorizontal: '18@ms',
    paddingVertical: '25@ms',
    borderRadius: 24,
  },

  container: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 12,
    flexDirection: 'row',
  },

  imageStyleWrapperLoading: {
    width: '60@ms',
    height: '60@ms',
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageWrapperStyleWrapperLoading: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageAdvStyleWrapperLoading: {
    width: 46,
    height: 46,
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageAdvLevelUpStyleWrapperLoading: {
    width: 30,
    height: 30,
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageAdvTopStyleWrapperLoading: {
    width: 73,
    height: 73,
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageStyleWrapper: {
    width: '60@ms',
    height: '60@ms',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageStyle: {
    width: '80@ms',
    height: '80@ms',
    borderRadius: 40,
    objectFit: 'cover',
  },

  detailsWrapper: { alignItems: 'flex-start', gap: '6@ms' },

  textHeader: {
    fontSize: SIZES.medium,
    color: COLORS.midnightBlue,
    fontWeight: '700',
  },

  countryUserContent: { flexDirection: 'row', alignItems: 'center', gap: 5 },

  flagImage: {
    width: '14@ms',
    height: '14@ms',
    borderRadius: 7,
  },

  phoneNumber: {
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },
});
