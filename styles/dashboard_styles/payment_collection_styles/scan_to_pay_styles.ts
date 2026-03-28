import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const scan_to_pay_styles = StyleSheet.create({
  mainContainer: {
    width: '90%',
    marginHorizontal: 'auto',
    flexDirection: 'column',
    gap: SIZES.xSmall,
    marginBottom: 150,
  },

  mainLowerContainer: {
    // width: '100%',
    // marginHorizontal: 'auto',
    flexDirection: 'column',
    gap: SIZES.xSmall,
    marginBottom: 150,
    paddingHorizontal: 20,
  },

  mainContainer_Loader: {
    width: '100%',
    marginHorizontal: 'auto',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SIZES.xSmall,
  },

  scanToPayContainer: {
    backgroundColor: COLORS.white,
    flexDirection: 'column',
    width: '100%',
  },
  app: {
    flexDirection: 'column',
    gap: SIZES.xSmall,
    padding: SIZES.large,
  },
  scanToPayQrContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SIZES.xSmall,
    paddingVertical: SIZES.small,
  },
  scanToPayText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    marginTop: SIZES.xSmall,
    color: COLORS.greyBlue,
  },
  optionContainer: {
    flexDirection: 'column',
    gap: SIZES.xSmall,
  },
  accountStatementContainer: {
    width: '90%',
    marginHorizontal: 'auto',
    flexDirection: 'column',
    flex: 1,
    marginTop: 20,
    gap: 20,
  },
});
