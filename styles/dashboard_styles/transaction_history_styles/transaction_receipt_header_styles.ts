import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const transaction_receipt_header_styles = ScaledSheet.create({
  containerOne: {
    paddingHorizontal: '19@ms',
    paddingVertical: '13@ms',
    backgroundColor: COLORS.white,
    borderBottomWidth: 0.9,
    borderBottomColor: COLORS.brandDarkColorWinner,
    // borderStyle: 'dashed',
    borderRadius: '8@ms',
  },

  containerOneMiddle: {
    paddingHorizontal: '19@ms',
    paddingVertical: '13@ms',
    backgroundColor: COLORS.white,
    borderBottomWidth: 0.908,
    borderRadius: '8@ms',
    borderBottomColor: COLORS.brandDarkColorWinner,
  },

  recipient: {
    paddingHorizontal: '19@ms',
    paddingVertical: '13@ms',
    backgroundColor: COLORS.white,
    borderRadius: '8@ms',
    gap: 17,
  },

  containerOneMajorLogo: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: '2@ms',
    // borderWidth: 1
  },

  containerOneLogo: {
    width: '30@ms',
    height: '30@ms',
    borderRadius: 200,
  },

  billerDetails: {
    fontSize: SIZES.small,
    textAlign: 'center',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  bigTitle: {
    fontSize: SIZES.xLarge,
    // paddingBottom: '5@ms',
    color: COLORS.steelBlue,
    textAlign: 'center',
    fontWeight: '600',
  },

  smallStatusContainer: {
    paddingBottom: 0,
    paddingHorizontal: '12@ms',
    paddingVertical: '2@ms',
  },

  smallStatusContainerProcessing: { backgroundColor: COLORS.cloudyWhite },

  smallStatusContainerCompleted: { backgroundColor: COLORS.pastelGreen },

  secondBigTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    paddingBottom: '5@ms',
    color: COLORS.steelBlue,
  },

  statusRowContainer: {
    // marginVertical: '1@ms',
    gap: '13@ms',
  },

  billWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: '3@ms',
  },

  billWrapperText: {
    fontWeight: '500',
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    textTransform: 'capitalize',
  },

  statusRow: {
    // marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: '13@ms',
  },

  statusDateRow: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  statusRowDate: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
});

export const transaction_receipt_styles_styles = ScaledSheet.create({
  container: {
    gap: 16,

    paddingVertical: 15,
    paddingBottom: 18,
  },

  rowContainer: { marginVertical: '0@ms' },

  titleStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  subtitleStyle: {
    fontSize: SIZES.small,
    textTransform: 'capitalize',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  subtitleStyleTime: {
    fontSize: SIZES.small,
    textTransform: 'uppercase',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  txIdWrapperStyle: { marginVertical: 0 },
});
