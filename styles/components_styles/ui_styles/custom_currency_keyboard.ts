import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const custom_currency_keyboard = ScaledSheet.create({
  keyboard: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10@ms',
    width: '85%',
  },
  row: {
    flexDirection: 'row',
    gap: '10@ms',
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // height: '71@vs',
    height: '60@vs',
    backgroundColor: COLORS.Secondary,
    borderRadius: '24@ms',
    // width: '116@ms',
    width: '80@ms',
  },

  deleteButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // height: '71@vs',
    height: '65@vs',
    backgroundColor: COLORS.Secondary,
    borderRadius: '24@ms',
    // width: '116@ms',
    width: '80@ms',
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
