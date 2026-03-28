import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_select_business_type_style = StyleSheet.create({
  modalContainer: { margin: 0 },
  componentStyle: {
    width: '100%',
    // height: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 0,
  },

  titleStyle: {
    fontSize: SIZES.xLarge,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  textStyle: {
    fontSize: SIZES.medium,
    fontWeight: '400',
    color: COLORS.greyLigthText,
  },

  buttonStyle: {
    backgroundColor: COLORS.lightBlueBackground,
  },
  input: {
    height: 40,
    flex: 1,
    paddingLeft: 8,
    backgroundColor: COLORS.Secondary,
  },
  searchIcon: {
    marginRight: 8,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 20,
    borderColor: COLORS.Secondary,
    borderWidth: 1,
    paddingLeft: 14,
    backgroundColor: COLORS.Secondary,
    borderRadius: 16,
    paddingHorizontal: 20,
  },

  ComponentStyle: {
    // padding: 20,
    borderRadius: 34,
    justifyContent: 'space-between',
    height: 220,
    marginBottom: 20,
    overflow: 'hidden',
  },

  ComponentStyleWrapper: {
    paddingHorizontal: 20,
  },

  firstRow: {
    height: '100%',
    marginBottom: 20,
    paddingVertical: 20,
    paddingBottom: 500,
  },

  containerItem: {
    paddingVertical: 15,
    width: '100%',
    //   backgroundColor:"red",
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.SenseBorder,
  },

  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    // alignItems: 'center'
  },
  innerBalanceContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  symbolStyle: {
    width: 30,
    height: 30,
  },
  markStyle: {
    width: 20,
    height: 20,
  },
  reviewStyle: {
    textAlign: 'center',
    fontSize: SIZES.large,
    color: COLORS.greyBlue,
    // marginVertical: 10
  },

  balanceStyleAmount: {
    color: COLORS?.primaryBlack,
    fontSize: SIZES.medium,
    fontWeight: '500',
  },
});
