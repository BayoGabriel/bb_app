import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const card_wrapper_styles = ScaledSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    height: Platform.OS === 'android' ? '210@ms' : '240@ms',
    borderRadius: 24,
    overflow: 'hidden',
  },

  bodyBackground: {
    height: '100%',
    width: '100%',
    borderRadius: 15,
    padding: 25,
    gap: 34,
  },

  bodyBGContent: {
    position: 'absolute',
    top: 0,
    right: 0,
    height: '100%',
    width: '100%',
  },
});
