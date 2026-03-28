import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const set_amount_styles = ScaledSheet.create({
  bodyContainer: {
    paddingHorizontal: 0,
  },
  bodyContentWrapper: {
    backgroundColor: COLORS.white,
    paddingBottom: 20,
  },
  topContentsContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 25,
    paddingVertical: 10,
    // backgroundColor:"red"
    // marginBottom: "15@ms",
  },
  whiteBodyContentWrapper: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  maiinContainer: {
    gap: 20,
    paddingVertical: 14,
  },
  repaymentMainContainer: {
    gap: 1,
    padding: 10,
  },
  touchableListContainer: {
    gap: 20,
  },
  reviewPaymentContainer: {
    gap: 1,
  },
  userContainerStyle: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: "red",
    paddingVertical: 10,
  },
  userInfoDetailsStyles: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleTextStyle: {
    fontSize: SIZES.large,
    color: COLORS.midnightBlue,
    fontWeight: '700',
  },
  touchableStlye: {
    paddingVertical: 25,
    paddingHorizontal: 15,
    backgroundColor: COLORS.Secondary,
    borderRadius: 20,
  },
  labelTitle: {
    fontSize: SIZES.lminiSmall,
    fontWeight: '600',
    color: COLORS.primaryBlack,
  },
  transactionInfoContainer: {
    gap: 15,
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 20,
    borderRadius: 10,
  },
  repaymentTransactionInfoContainer: {
    gap: 15,
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  checkedCircleItem: {
    width: 20,
    height: 20,
  },
  transactionImage: {
    width: 60,
    height: 60,
  },
  bottomButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    width: '45%',
  },
  payButtonContainer: {
    width: '100%',
  },
  cancelButton: {
    backgroundColor: COLORS.buttonFaintBGColor,
  },
  cancelButtonText: {
    color: COLORS.black,
  },
  proceedButton: {
    backgroundColor: COLORS.balanceBlue,
  },
  topBankIconStyle: {
    borderRadius: 20,
    width: 40,
    height: 40,
  },

  bankIconImageAdvStyle: {
    borderRadius: 40,
    width: 60,
    height: 60,
  },

  bankIconImageStyle: {
    borderRadius: 20,
    width: 60,
    height: 60,
  },

  contentDetailsStyle: {
    width: '100%',
    backgroundColor: COLORS.darkWhite,
    paddingVertical: 5,
    paddingHorizontal: 20,
  },

  contentDetailsWrapperStyles: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4.5,
    backgroundColor: COLORS.white,
    paddingHorizontal: 25,
    paddingVertical: 6,
    borderRadius: 15,
  },

  contentDetailsTextOne: {
    fontSize: SIZES.medium,
    color: COLORS.greyBlue,
    fontWeight: '500',
  },

  contentDetailsTextTwo: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },
});

export default set_amount_styles;
