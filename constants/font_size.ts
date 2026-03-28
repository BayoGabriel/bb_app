import { PixelRatio, Platform } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

const fontSize = PixelRatio.getFontScale();

export const FONT = {
  regular: 'DMRegular',
  medium: 'DMMedium',
  bold: 'DMBold',
};

export const fontArranger = (num: number) => {
  return fontSize > 1.4
    ? Platform.OS === 'android'
      ? moderateScale(num - 4.5)
      : moderateScale(num - 1.5)
    : fontSize > 1.3
    ? Platform.OS === 'android'
      ? moderateScale(num - 4)
      : moderateScale(num - 1)
    : fontSize > 1.2
    ? Platform.OS === 'android'
      ? moderateScale(num - 3.3)
      : moderateScale(num - 0.1)
    : fontSize > 1.1
    ? Platform.OS === 'android'
      ? moderateScale(num - 1.8)
      : moderateScale(num - 1)
    : fontSize > 0.9
    ? Platform.OS === 'android'
      ? moderateScale(num - 1)
      : moderateScale(num - 1)
    : Platform.OS === 'android'
    ? moderateScale(num)
    : moderateScale(num - 1);
};

export const fontArrangerTwo = (num: number) => {
  return fontSize > 1.4
    ? Platform.OS === 'android'
      ? moderateScale(num - 9)
      : moderateScale(num - 4)
    : fontSize > 1.3
    ? Platform.OS === 'android'
      ? moderateScale(num - 8)
      : moderateScale(num - 3.5)
    : fontSize > 1.2
    ? Platform.OS === 'android'
      ? moderateScale(num - 8)
      : moderateScale(num - 4.5)
    : fontSize > 1.1
    ? Platform.OS === 'android'
      ? moderateScale(num - 6.5)
      : moderateScale(num - 2.2)
    : fontSize > 0.9
    ? Platform.OS === 'android'
      ? moderateScale(num - 4)
      : moderateScale(num - 1)
    : Platform.OS === 'android'
    ? moderateScale(num)
    : moderateScale(num - 1);
};

export const SIZES = {
  nutralSize: fontArranger(7.53),
  majorSmall: fontArranger(8),
  xlmajorSmall: fontArranger(9),
  xSmall: fontArranger(10),
  xlSmall: fontArranger(11),
  small: fontArranger(12),
  xminiSmall: fontArranger(13),
  miniSmall: fontArranger(14),
  lminiSmall: fontArranger(15),
  medium: fontArranger(16),
  xlmedium: fontArranger(17),
  xmedium: fontArranger(18),
  large: fontArrangerTwo(20),
  XMlarge: fontArrangerTwo(21),
  XMxllarge: fontArrangerTwo(21.5),
  lxLarge: fontArrangerTwo(22),
  lmxLarge: fontArrangerTwo(23),
  xLarge: fontArrangerTwo(24),
  xmLarge: fontArrangerTwo(25),
  xlmxLarge: fontArrangerTwo(26),
  xlmxmLarge: fontArrangerTwo(27),
  xlmxxmLarge: fontArrangerTwo(28),
  nutralLarge: fontArrangerTwo(29.32),
  xlxLarge: fontArranger(30),
  xxLarge: fontArranger(32),
  xxllLarge: fontArranger(34),
  normalLarge: fontArranger(35),
  minMaxLarge: fontArranger(36),
  maxLarge: fontArranger(40),
  xxMaxLarge: fontArranger(44),
  xxxlLarge: fontArranger(52),
  xmxmxlLarge: fontArranger(80),
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5.84,
    elevation: 5,
  },
};
