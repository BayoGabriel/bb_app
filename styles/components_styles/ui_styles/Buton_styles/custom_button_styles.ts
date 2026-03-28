import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_buttom_styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffdede',
    padding: 10,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
  },
  arrow: {
    position: 'absolute',
  },
  textButton: {
    color: 'white',
    fontSize: SIZES.medium,
    position: 'absolute',
    fontWeight: '600',
  },
});
