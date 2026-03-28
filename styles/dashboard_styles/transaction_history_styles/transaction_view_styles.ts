import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const transaction_view_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    // paddingTop: SIZES.small,
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: SIZES.small,
  },
  sheetContainer: {
    padding: 20,
  },
  sheetTitle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.darkText,
    marginBottom: 10,
  },
  optionItem: {
    paddingVertical: 12,
  },
  optionText: {
    fontSize: SIZES.medium,
    color: COLORS.primaryBlack,
  },
});

export const transaction_details_styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  fullcontainer: {
    marginTop: SIZES.small,
    flexDirection: 'column',
    gap: SIZES.small,
    paddingHorizontal: SIZES.small,
  },
  cardContainer: {},
  dash: {
    borderBottomWidth: 0.5,
    borderStyle: 'dashed',
    borderColor: COLORS.steelBlue,
    opacity: 0.6,
    paddingHorizontal: SIZES.medium,
  },
});
export const more_action_btn_styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: SIZES.small,
    padding: SIZES.medium,
    borderRadius: 8,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: SIZES.miniSmall,
  },
  btnText: {
    fontSize: SIZES.small,
    color: COLORS.RareBlue,
  },
  btnIcon: {
    width: SIZES.medium,
    height: SIZES.medium,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
export const transaction_details_header_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    alignItems: 'center',
    paddingHorizontal: SIZES.large,
    paddingVertical: SIZES.medium,
    borderRadius: SIZES.miniSmall,
    gap: 10,
  },
  customerName: {
    fontWeight: '500',
    fontSize: SIZES.small,
    color: COLORS.greyBlue,
  },
  successful: {
    fontWeight: '400',
    fontSize: SIZES.small,
  },

  success_text_color: { color: COLORS.emeraldGreen },

  successfulView: {
    backgroundColor: COLORS.successGreen,
    borderRadius: SIZES.xLarge,
    paddingHorizontal: SIZES.small,
    paddingVertical: 4,
  },
  price: {
    fontWeight: '700',
    fontSize: SIZES.xLarge,
    color: COLORS.midnightBlue,
  },
  date: {
    fontWeight: '400',
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
  },
});

export const transaction_header_adv_styles = StyleSheet.create({
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  creditText: {
    color: COLORS.turquoiseGreen,
  },
  debitText: {
    color: COLORS.midnightBlue,
  },
  statusCompleted: {
    backgroundColor: COLORS.successGreen,
  },
  statusProcessing: {
    backgroundColor: COLORS.primaryBlue + '20',
  },
  statusAwaiting: {
    backgroundColor: COLORS.lightBlack + '20',
  },
  statusFailed: {
    backgroundColor: '#FF4444' + '20',
  },

  imageOuterContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageContainer: {
    width: 35,
    height: 35,
    borderRadius: 200,
    // backgroundColor: COLORS.paleSkyBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
