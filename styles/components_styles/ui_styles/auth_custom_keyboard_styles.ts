import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const auth_custom_keyboard_style = ScaledSheet.create({
  keyboard: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10@ms',
  },
  row: {
    flexDirection: 'row',
    gap: '10@ms',
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '71@vs',
    backgroundColor: COLORS.Secondary,
    borderRadius: '24@ms',
    width: '116@ms',
  },
  deleteButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '71@vs',
    backgroundColor: COLORS.Secondary,
    borderRadius: '24@ms',
    width: '116@ms',
  },
  buttonText: {
    fontSize: SIZES.xLarge,
    color: COLORS.deepIndigo,
  },

  imageStyle: {
    width: '30@ms',
    height: '30@ms',
  },
});
