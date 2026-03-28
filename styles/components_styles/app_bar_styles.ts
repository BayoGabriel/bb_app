import { SIZES } from '@/constants/font_size';
import { moderateScale, ScaledSheet } from 'react-native-size-matters';

export const app_bar_styles = ScaledSheet.create({
  barStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 5,
  },

  rowSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // gap: '10@ms',
  },

  hideIcon: {
    width: '40@ms',
    height: '40@ms',
  },

  IconStyle: {
    width: '50@ms',
    height: '50@ms',
    resizeMode: 'contain',
  },

  iconSizeStyle: {
    width: '37@ms',
    height: '37@ms',
    borderRadius: 100,
  },
});

export const profile_badge_styles = ScaledSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    borderWidth: 4,
    borderRadius: 50,
    width: '50@ms',
    height: '50@ms',
  },
  text: {
    fontSize: SIZES.xlmedium,
    fontWeight: '600',
    marginTop: moderateScale(5),
    marginLeft: moderateScale(10),
  },
});
