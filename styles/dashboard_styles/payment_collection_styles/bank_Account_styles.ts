import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const bank_account_card_styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.white,
    padding: SIZES.xSmall,
    borderRadius: SIZES.small,
    flexDirection: 'column',
    width: '100%',
  },
  bgContainer: {
    backgroundColor: COLORS.newBlue,
    padding: SIZES.small,
    borderRadius: SIZES.small,
    flexDirection: 'column',
    width: '100%',
    marginTop: SIZES.xLarge,
  },
  firstTextStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: 'bold',
    color: COLORS.primaryBlack,
  },
  secondTextStyle: {
    fontSize: SIZES.small,
    fontWeight: 'normal',
    color: COLORS.greyBlue,
  },
  dash: {
    width: 1,
    height: '100%',
    backgroundColor: COLORS.greyBlue,
  },
  flexView: {
    flexDirection: 'row',
    // alignItems: 'center',
    width: '100%',
    gap: SIZES.xSmall,
    marginTop: SIZES.small,
  },
  imageAndText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.nutralSize,
  },
  logo: {
    width: SIZES.large,
    height: SIZES.large,
    borderRadius: 10,
  },
});
