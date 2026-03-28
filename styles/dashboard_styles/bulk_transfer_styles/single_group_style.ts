import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const single_group_styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    marginBottom: 10,
  },

  first_container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  secondTextStyle: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '500',
    color: COLORS.primaryBlack,
    textAlign: 'center',
  },

  borderView: {
    width: 10,
    height: 10,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.lightBlack,
  },

  iconContainer: {
    width: 20,
    height: 20,
  },
});
export const single_payment_styles = StyleSheet.create({
  flexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.primaryBlack,
    textAlign: 'center',
  },
  iconContainer: {
    width: 20,
    height: 20,
  },
});
