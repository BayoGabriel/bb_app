import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import fonts from '@/utils/fonts';
import { ScaledSheet } from 'react-native-size-matters';

export const amount_bills_review_modal_builder_styles = ScaledSheet.create({
  modal_wrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
  },

  modal_wrapper_content: { margin: 10, borderRadius: 30 },

  ComponentStyle: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '100%',
    overflow: 'hidden',
  },

  ComponentExpressStyle: {
    height: '100%',
    position: 'relative',
  },

  firstRow: {
    alignItems: 'center',
  },

  circleStyle: {
    width: '30@ms',
    height: '30@ms',
    backgroundColor: COLORS.Primary,
    borderRadius: 20,
    marginBottom: 10,
  },

  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
  },

  reviewDissolvedStyle: {
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontSize: fonts.heading5.fontSize,
    fontWeight: '600',
  },

  desciptionStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
  },

  desciptionDesolvedStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
    textDecorationLine: 'line-through',
  },

  secondRowWrapper: { width: '100%' },

  secondRowContent: { gap: 2 },

  secondRowContentText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },

  secondRowContentView: { height: 150, paddingVertical: 18 },

  secondRow: {
    width: '100%',
    gap: 17,
    paddingVertical: 10,
  },

  secondInnerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  secondInnerRowTitleStyleWrapper: { width: '60%', alignItems: 'flex-start' },

  secondInnerRowTitleStyle: {
    fontSize: SIZES.small,
    // textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
  },

  secondInnerRow2TitleStyle: {
    fontSize: SIZES.miniSmall,
    // textAlign: 'center',
    color: COLORS.greyBlue,
    fontWeight: '400',
  },

  indicatorWrapper: { flexDirection: 'row', alignItems: 'center', gap: 5 },

  secondInnerRowDesciptionStyleWrapper: {
    width: '40%',
    alignItems: 'flex-end',
  },

  totalWrapper: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    paddingTop: 24,
    borderTopColor: COLORS?.paleSilver,
    borderTopWidth: 1,
  },

  totalWrapperTitle: {
    fontSize: SIZES.miniSmall,
    color: COLORS?.lightBlack,
    fontWeight: '400',
  },

  totalWrapperTitleContent: {
    color: COLORS.midnightBlue,
    fontWeight: '600',
    fontSize: SIZES.large,
  },

  secondInnerRowDesciptionStyle: {
    fontSize: SIZES.small,
    // textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '500',
  },

  thirdInnerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
    backgroundColor: COLORS.pastelGreen,
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 16,
  },

  fourthInnerRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  circleSmilleStyle: {
    width: 30,
    height: 30,
    backgroundColor: COLORS.Primary,
    borderRadius: 20,
    marginBottom: 10,
  },

  paymentSourceStyle: {
    fontSize: SIZES.medium,
  },

  iconStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  plusImage: {
    width: 16,
    height: 16,
  },

  iconTextStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    // lineHeight: 24
  },

  checkedCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkedCircleItem: {
    width: 20,
    height: 20,
  },

  containerStyle: {
    width: '100%',
  },

  deleteContainerStyleForDelete: {
    backgroundColor: COLORS.closingColor,
  },
  containersDelete: {},

  containersDeleteIcon: { width: 20, height: 20 },
});
