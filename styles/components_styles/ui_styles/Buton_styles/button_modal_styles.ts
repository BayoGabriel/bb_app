import { COLORS } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export const button_modal_styles = StyleSheet.create({
  button: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    borderRadius: 10,
    textAlign: 'center',
  },
  text: {
    color: COLORS.white,
    textAlign: 'center',
    fontWeight: '600',
  },
});
