import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const select_bank_styles = ScaledSheet.create({
  inputContainerStyle: {
    backgroundColor: COLORS.inputColor,
    width: '100%',
    padding: 10,
    borderColor: COLORS.Primary,
    // borderWidth: 0.17,
    //   borderWidth: 0.5,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // height: 60,
  },
  labelInputSelectorContainerStyle: {
    backgroundColor: COLORS.inputColor,
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderColor: COLORS.Primary,
    // borderWidth: 0.17,
    //   borderWidth: 0.5,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // height: 60,
  },

  textLabelStyle: {
    marginLeft: 5,
  },
  labelSelectorTextLabelStyle: {
    marginLeft: 5,
    fontWeight: '500',
    color: COLORS.lightBlack,
  },

  labelSelectorTextLabelStyleSeleted: {
    color: COLORS.midnightBlue,
    fontWeight: '600',
  },

  usernameStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.lightBlack,
    marginBottom: 5,
    marginLeft: 5,
  },
  labelSelectorTopText: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    marginBottom: 5,
    marginLeft: 5,
  },

  textIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelSelectionStylContainer: {
    fontSize: SIZES.large,
    // width: "95%",
    // paddingVertical: 10,
    fontWeight: '600',
    // paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectionStylContainer: {
    fontSize: SIZES.large,
    width: '95%',
    paddingVertical: 10,
    fontWeight: '600',
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 40,
  },

  symbolStyle: {
    width: 28,
    height: 28,
  },
  buttonContainerTitleStyle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
  },
  iconStyle: {
    width: 8,
    height: 16,
  },

  icon_normal_style: {
    width: 24,
    height: 24,
  },

  dropIconStyle: {
    width: 12,
    height: 6.8,
  },
  bankIconStyle: {
    width: 33,
    height: 33,
    marginRight: 10,
  },
  errorStyle: {
    fontSize: SIZES.small,
    marginTop: 5,
    marginLeft: 5,
    color: COLORS.error,
  },
});
