import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const set_payment_styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 24,
  },

  amount_container: {
    flexDirection: 'column',
    gap: 14,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  firstText: {
    width: '100%',
    textAlign: 'center',
  },

  secondText: {
    color: COLORS.primaryBlack,
    fontSize: SIZES.nutralLarge,
    fontWeight: 'bold',
  },
});
