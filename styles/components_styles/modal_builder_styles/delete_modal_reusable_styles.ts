import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const delete_modal_reusable_styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
    flexDirection: 'column',
    gap: 20,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginBottom: 10,
  },
  subTitle: {
    fontSize: SIZES.lminiSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
    textAlign: 'center',
  },
});
