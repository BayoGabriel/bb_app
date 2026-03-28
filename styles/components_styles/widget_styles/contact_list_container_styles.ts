import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const contact_list_container_styles = ScaledSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 10,
  },

  containerWrapper: {
    flexGrow: 1,
  },

  containerWrapperContent: {
    width: '100%',
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },

  imageWrapper: {
    width: '40@ms',
    height: '40@ms',
    borderRadius: 20,
  },

  imageWrapperBody: {
    width: '100%',
    height: '100%',
    borderRadius: 200,
  },

  bodyContent: {
    flexGrow: 1,
  },

  bodyContentMajor: { gap: 2 },

  bodyContentMajorTitle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
  },

  bodyContentMajorState: { flexDirection: 'row', alignItems: 'center', gap: 5 },

  bodyContentMajorStateSubTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.small,
    fontWeight: '400',
  },

  bodyContentMajorStateLogo: {
    width: '10@ms',
    height: '10@ms',
  },

  BodyContentMinor: {
    backgroundColor: COLORS.frostWhiteBg,
    paddingHorizontal: 9.5,
    paddingVertical: 3,
    borderRadius: 24,
  },

  BodyContentMinorText: {
    color: COLORS.Primary,
    fontSize: SIZES.xSmall,
    fontWeight: '400',
  },
});
