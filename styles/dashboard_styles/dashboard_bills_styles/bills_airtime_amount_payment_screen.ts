import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const bills_airtime_amount_payment_screen_styles = ScaledSheet.create({
  hdd: { flex: 1, justifyContent: 'space-between', marginBottom: '50@s' },

  parent: {
    paddingTop: '60@s',
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@s',
  },

  desciptionTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: '22@s'
  },

  ben: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: '22@s',
    marginBottom: 5,
    marginTop: 5,
  },

  topContainer: {
    width: '100%',
    flex: 1,
    marginVertical: 6,
  },

  contentState: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  contentStateMinor: {
    width: '100%',
  },

  middlesContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 30,
    paddingHorizontal: '20@ms',
  },

  middlesAdvContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: 10,
    paddingHorizontal: '20@ms',
    gap: 20,
  },

  bottomContainer: {
    width: '100%',
    flex: 1,
    height: '100%',
  },

  maxContainer: {
    justifyContent: 'center',
  },

  keyboard_container: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  input: {
    // width: 200,
    height: '40@s',
    marginBottom: '10@s',
    paddingHorizontal: '10@s',
    fontSize: SIZES.maxLarge,
    color: COLORS.coolGray,
    fontWeight: '600',
  },

  balanceContainer: {
    marginTop: '20@s',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  otpContainer: {
    marginTop: '20@s',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: '10@s',
    backgroundColor: COLORS.darkWhite,
    borderRadius: '10@s',
  },

  button_bottom: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingHorizontal: 20,
  },
});
