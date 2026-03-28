import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const otp_screen_style = ScaledSheet.create({
  top: {
    flex: 0.9,
    gap: '30@ms',
  },

  topWrapper: {
    flex: 0.95,
    gap: '20@ms',
  },

  topContent: {
    gap: '12@ms',
  },

  text: {
    fontSize: SIZES.lxLarge,
  },

  row2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: '20@ms',
  },

  bottomStyle: {
    marginBottom: '20@ms',
  },

  titleStyle: {
    fontSize: SIZES.lxLarge,
  },

  desciptionTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: '22@ms'
  },

  otpContainer: {
    marginTop: '20@ms',
  },

  codeSender: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  orDescription: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.lightBlack,
  },
});
