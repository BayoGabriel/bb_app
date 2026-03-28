import { COLORS } from '@/constants/Colors';
import { ScaledSheet } from 'react-native-size-matters';

export const template_style = ScaledSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@ms',
    justifyContent: 'space-between',
  },
});
