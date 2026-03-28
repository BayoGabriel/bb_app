import { PixelRatio } from 'react-native';

export const main_scale = () => {
  const fontSize = PixelRatio.getFontScale();

  return fontSize > 1.4
    ? 10000000000
    : fontSize > 1.3
    ? 100000000000
    : fontSize > 1.2
    ? 1000000000000
    : fontSize > 1.1
    ? 10000000000000
    : 10000000000000;
};

export const su_main_scale = () => {
  const fontSize = PixelRatio.getFontScale();

  return fontSize > 1.4
    ? 1000000
    : fontSize > 1.3
    ? 10000000
    : fontSize > 1.2
    ? 10000000
    : fontSize > 1.1
    ? 100000000
    : 1000000000;
};
