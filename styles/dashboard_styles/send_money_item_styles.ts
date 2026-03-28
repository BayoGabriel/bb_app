import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const send_money_item_styles = StyleSheet.create({
  ComponentStyle: {
    paddingHorizontal: 20,
    borderRadius: 34,
    alignItems: 'flex-start',
    // justifyContent: 'space-between',
    height: '96%',
    width: '100%',
    backgroundColor: COLORS.white,
    position: 'relative',
  },

  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },

  titleStyle: {
    fontSize: SIZES.large,
    textAlign: 'center',
  },

  accountsAndManageBtnContainer: {
    justifyContent: 'space-between',
    // backgroundColor:"red",
    flex: 1,
    paddingVertical: 30,
  },
  manageBtn: {
    backgroundColor: COLORS.AcentColor,
    padding: 20,
    alignItems: 'center',
    borderRadius: 15,
  },
  manageBtnText: {
    fontSize: SIZES.medium,
  },

  hspace: {
    backgroundColor: COLORS.snowWhite,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 10,
    borderRadius: 20,
    paddingHorizontal: 10,
    width: '100%',
    height: 70,
  },

  menuLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  leadingIconContainer: {
    width: 46.76,
    height: 50,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  leadingIcon: { width: 40, height: 40, resizeMode: 'contain' },

  trailingIcon: { width: 16, height: 16, resizeMode: 'contain' },

  menuTitle: {
    fontSize: SIZES.miniSmall,
    // lineHeight: 20,
    color: COLORS.steelBlue,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: SIZES.small,
    // lineHeight: 16,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
});
