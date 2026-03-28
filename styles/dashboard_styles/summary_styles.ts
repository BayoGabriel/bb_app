import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const summary_styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginTop: 15,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  adv_row: {
    flexDirection: 'row',
    gap: 20,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  textWrap: {
    flexDirection: 'column',
  },

  label: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },
  amount: {
    fontSize: SIZES.xlSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
    marginTop: 2,
  },

  netBalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 20,
  },
  netLabel: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },
  netAmount: {
    fontSize: SIZES.xlSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },
});
