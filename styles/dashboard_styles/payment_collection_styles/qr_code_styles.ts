import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const qr_code_styles = StyleSheet.create({
  container: {
    padding: 4,
    borderWidth: 0.5,
    borderColor: COLORS.RareBlue,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: SIZES.small,
    position: 'relative',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    zIndex: 20,
  },
  blur: {
    position: 'absolute',
    opacity: 0.9,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
    borderRadius: 40,
    filter: 'blur(10px)',
  },

  blurs: {
    width: '100%',
    height: '100%',
    padding: 20,
    margin: 16,
    textAlign: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 20,
  },
});
