import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const cashback_styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.white,
    width: '100%',
    padding: SIZES.small,
    borderRadius: SIZES.small,
  },

  btnStyleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.inputColor,
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6.5,
    paddingHorizontal: SIZES.small,
    borderRadius: SIZES.large,
    fontSize: SIZES.small,
  },

  firstTextAdvStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
    textAlign: 'left',
  },

  firstTextStyle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.lightBlack,
    textAlign: 'left',
  },

  secondTextAdvStyle: {
    fontSize: SIZES.lxLarge,
    fontWeight: '700',
    color: COLORS.midnightBlue,
    width: '100%',
  },

  secondTextStyle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.lightBlack,
    textAlign: 'left',
    width: '100%',
  },

  viewBtnStyle: {
    paddingHorizontal: 10.5,
    paddingVertical: 9,
    borderRadius: 27,
  },

  btnStyle: {
    backgroundColor: COLORS.transparent,
    padding: 0,
    borderRadius: SIZES.large,
    fontSize: 4,
  },

  btnTextStyle: {
    fontSize: SIZES.small,
    fontWeight: '600',
  },

  custom: {},
  overviewbtn: {
    borderRadius: 30,
    flexDirection: 'row',
    gap: 4,
    backgroundColor: COLORS.white,
    padding: 5,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
});
