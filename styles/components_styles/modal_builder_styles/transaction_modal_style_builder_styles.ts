import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const transaction_modal_style_builder = StyleSheet.create({
  container: { position: 'relative', height: '100%' },

  ComponentStyle: {
    padding: 20,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ComponentStyleWrapper: {
    padding: 20,
    height: '100%',
    position: 'relative',
  },

  firstRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  iconImageContainer: {
    flexDirection: 'row',
    position: 'relative',
    // backgroundColor: "red",
    // paddingVertical: 10,
  },
  iconStyle: {
    width: 60,
    height: 60,
    zIndex: 9,
  },
  imageContainerStyle: {
    position: 'absolute',
    left: 45,
    top: 1,
  },
  imageStyle: {
    borderRadius: 20,
    width: 60,
    height: 60,
  },
  exportIconStyle: {
    width: 10,
    height: 10,
  },
  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
  },
  amountStyle: {
    // textAlign: "center",
    fontSize: SIZES.xLarge,
    color: COLORS.darkText,
    fontWeight: '600',
  },

  descriptionContainer: {
    paddingHorizontal: 25,
    marginBottom: 15,
    gap: 5,
    marginTop: 12,
  },

  description_title_Style: {
    fontSize: SIZES.large,
    color: COLORS.greyBlue,
    fontWeight: '600',
  },

  desciptionStyle: {
    fontSize: SIZES.miniSmall,
    // textAlign: "center",
    color: COLORS.greyBlue,
    fontWeight: '400',
  },

  secondRow: {
    marginTop: 10,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },

  secondInnerRowTitleStyle: {
    fontSize: SIZES.small,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
    gap: 10,
  },

  buttonWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginTop: 25,
    paddingHorizontal: 20,
    // backgroundColor: COLORS.lightBlueBackground,
    // paddingVertical: 10,
    // alignItems: "center",
    position: 'absolute',
    bottom: '8%',
  },

  buttonContent: {
    width: '48%',
  },
  cancelButton: {
    backgroundColor: COLORS.lightBlueBackground,
    color: COLORS.steelBlue,
  },
});
