import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const edit_payment_styles = StyleSheet.create({
  line: {
    height: 1,
    backgroundColor: COLORS.sereneBlueGray,
    marginVertical: 10,
    marginHorizontal: 12,
  },
  content: { padding: SIZES.small, position: 'relative', height: '100%' },

  btnstyle: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },

  beneficiary: {
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: SIZES.xlmedium,
    fontWeight: '600',
    color: COLORS.primaryBlack,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: SIZES.lminiSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
    textAlign: 'center',
  },
});
