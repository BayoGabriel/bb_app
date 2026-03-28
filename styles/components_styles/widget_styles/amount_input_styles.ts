import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const amount_input_styles = StyleSheet.create({
  inputContainerStyle: {
    backgroundColor: COLORS.Secondary,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: COLORS.brandDarkColor,
  },

  usernameStyle: {
    fontSize: SIZES.xSmall,
    color: COLORS.Express_Color,
    marginBottom: 5,
    marginLeft: 5,
  },

  leftContainer: {
    fontSize: SIZES.large,
    width: '25%',
    paddingVertical: 3,
    fontWeight: '600',
    paddingHorizontal: 10,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 40,
  },

  leftIconStyle: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  leftIconStyle_more: {
    width: 16,
    height: 16,
  },

  middleContainer: {
    fontSize: SIZES.medium,
    width: '60%',
    paddingVertical: 5,
    fontWeight: '600',
    paddingHorizontal: 10,
  },

  middleNonContainer: {
    fontSize: SIZES.medium,
    width: '90%',
    paddingVertical: 5,
    fontWeight: '600',
    paddingHorizontal: 10,
  },

  rightContainer: {
    width: '5%',
    paddingHorizontal: 10,
  },

  iconStyle: {
    width: 30,
    height: 30,
  },

  buttonContainer: {
    backgroundColor: '#F7F7F7',
    paddingVertical: 14,
    marginVertical: 10,
    width: '34%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  symbolStyle: {
    width: 28,
    height: 28,
  },
  buttonContainerTitleStyle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
  },
  arrowStyle: {
    width: 8,
    height: 16,
  },

  symbolLocalCurrencyStyle: {
    width: 16,
    height: 16,
  },
  phoneStyle: {
    width: 22,
    height: 22,
  },
});
