import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Dimensions, Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

const { height } = Dimensions.get('window');

const bulk_transfer_styles = ScaledSheet.create({
  bodyContainer: {
    paddingHorizontal: 0,
  },
  bodyContentWrapper: {
    backgroundColor: COLORS.snowWhite,
    paddingHorizontal: 0,
    paddingBottom: 20,
  },
  sendAmountBodyContainer: {},
  topContainer: {
    // paddingTop: "60@s",
    backgroundColor: COLORS.white,
    width: '100%',
    padding: '20@s',
  },
  topContentsContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 20,
    // backgroundColor:"red"
    // marginBottom: "15@ms",
  },
  emptyContainer: {
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whiteBodyContentWrapper: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  maiinContainer: {
    gap: 20,
    paddingVertical: 0,
    position: 'relative',
    height: height * 0.8,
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
  //   buttonContainer:{
  //     width: "45%",
  //   },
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

  beginStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.coolGray,
    textAlign: 'center',
    fontWeight: '400',
  },

  buttonContainer: {
    marginTop: '20@s',
    width: '100%',
    alignItems: 'center',
  },
  addPaymentButton: {
    backgroundColor: COLORS.buttonFaintBGColor,
    color: COLORS.RareBlue,
  },

  topTitleStyle: {
    fontSize: SIZES.lminiSmall,
    color: COLORS.coolGray,
    fontWeight: '400',
    lineHeight: '22@s',
  },
  topButtonsContainer: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
  },

  buttonTitle: {
    fontSize: SIZES.lminiSmall,
    color: COLORS.midnightBlue,
    fontWeight: '600',
    marginBottom: '10@s',
  },

  clearAll: {},

  clearAllText: {
    fontSize: SIZES.miniSmall,
    color: COLORS.magenta,
    fontWeight: '500',
  },

  spacer: {
    height: '20@s',
  },
  dataContainerStyle: {
    // borderWidth: 1,
  },

  dataInnerContainerStyle: {
    paddingHorizontal: '20@s',
    marginVertical: '10@s',
  },

  bottomContainer: {
    flex: 0.2,
    paddingHorizontal: '20@s',
  },
  loadingStyle: { gap: '10@s' },

  remarkStyle: {
    backgroundColor: COLORS.Secondary,
    width: '100%',
    borderRadius: 10,
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyLigthText,
    paddingHorizontal: '19@s',
    paddingVertical: Platform.OS === 'android' ? '10@s' : '13@s',
  },

  amount_style: {
    fontSize: SIZES.medium,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  date_style: {
    fontSize: SIZES.miniSmall,
    color: COLORS.greyBlue,
    fontWeight: '500',
  },
});

export default bulk_transfer_styles;
