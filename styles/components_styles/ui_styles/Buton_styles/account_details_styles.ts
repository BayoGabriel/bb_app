import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const account_details_styles = ScaledSheet.create({
  LoginPinContainerViewInnerViewButtonText: {
    fontSize: SIZES.xlSmall,
    fontWeight: '400',
    color: COLORS.greyBlue,
  },
  text: {
    fontSize: SIZES.xSmall,
    color: COLORS.steelBlue,
    fontWeight: '500',
  },
  iconStyle: {
    width: '24@ms',
    height: '24@ms',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 9,
    borderColor: COLORS.lightGrey,
  },

  AccountViewButtonText: {
    fontSize: SIZES.xlSmall,
    fontWeight: '400',
    color: COLORS.white,
  },

  LoginPinContainerViewInnerViewButton: {
    backgroundColor: COLORS.lightGrey,
    // width: '120@ms',
    // height: '30@ms',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },

  AccountViewInnerViewButton: {
    backgroundColor: COLORS.greyBlue,
    width: '62@ms',
    height: '24@ms',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  topStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 30,
    display: 'flex',
  },

  amountStyle: {
    fontSize: SIZES.xLarge,
    fontWeight: '600',
    color: COLORS.midnightBlue,
    marginTop: 4,
  },
});
