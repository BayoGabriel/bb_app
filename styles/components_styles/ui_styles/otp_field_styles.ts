import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const otp_fields_style = ScaledSheet.create({
  pinStyleContainer: {
    // width: '70%',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    gap: 10,
    // borderWidth: 1
  },

  optContainetSpaceWrapper: {
    width: '90%',
  },

  optContainetSpace: {
    width: '100%',
    height: '40@ms',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  optContainetSpaceTextOnly: {
    borderWidth: 10,
    borderColor: COLORS.BrandColor,
  },

  underlineStyleFilledBase: {
    width: '46@ms',
    height: '46@ms',
    borderWidth: 1,
    color: COLORS.lightBlack,
    borderColor: COLORS.Primary,
    fontSize: SIZES.large,
    borderRadius: '10@ms',
    fontWeight: 'bold',
    backgroundColor: COLORS.darkWhite,
    textAlign: 'center',
  },

  pinStyle: {
    color: COLORS.steelBlue,
    borderColor: COLORS.Secondary,
    fontSize: SIZES.xlxLarge,
    borderRadius: 200,
    fontWeight: 'bold',
    backgroundColor: COLORS.Secondary,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center', // Center the text horizontally
    textAlignVertical: 'center',
    width: '20@ms',
    height: '20@ms',
  },

  pinSymbolStyle: {
    width: '20@ms',
    height: '20@ms',
    borderRadius: 200,
    backgroundColor: COLORS.midnightBlue,
  },

  underlineStyleBase: {
    width: '45@ms',
    height: '45@ms',
    borderWidth: 1,
    color: COLORS.lightBlack,
    borderColor: COLORS.borderRollColor,
    fontSize: SIZES.large,
    borderRadius: '10@ms',
    fontWeight: 'bold',
    backgroundColor: COLORS.darkWhite,
  },

  hideContainer: {
    height: '50@ms',
    backgroundColor: COLORS.transparent,
    position: 'absolute',
    width: '100%',
    top: -4,
    bottom: 0,
  },

  pinhideContainer: {
    height: '50@ms',
    backgroundColor: COLORS.transparent,
    position: 'absolute',
    width: '100%',
    top: -4,
    bottom: 0,
  },

  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  pinCodeContainer: {
    borderWidth: 1,
    borderRadius: 10,
    width: Platform.OS === 'android' ? '45@ms' : '45@ms',
    height: Platform.OS === 'android' ? '45@ms' : '45@ms',
    color: COLORS.lightBlack,
    borderColor: COLORS.borderRollColor,
    fontSize: SIZES.maxLarge,
    fontWeight: 'bold',
    backgroundColor: COLORS.darkWhite,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pinCodeText: {
    textAlign: 'center',
    width: Platform.OS === 'android' ? '45@ms' : '45@ms',
    height: Platform.OS === 'android' ? '45@ms' : '45@ms',
    borderRadius: 10,
    borderWidth: 1,
    paddingTop: Platform.OS === 'android' ? 0 : 9,
    alignItems: 'center',
    textAlignVertical: 'center',
    color: COLORS.lightBlack,
    // backgroundColor: COLORS.black
  },

  placeholderText: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
