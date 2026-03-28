import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const card_styles = ScaledSheet.create({
  topStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 30,
    display: 'flex',
  },
  container: {
    padding: '10@ms',
    backgroundColor: COLORS.white,
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '10@ms',
    paddingVertical: '10@ms',
    backgroundColor: COLORS.frostWhiteBg,
    borderRadius: '20@ms',
    gap: '10@ms',
    width: '100%',
  },
  btn: {
    width: '50%',
  },
  img: {
    width: '100%',
    height: 250,
    resizeMode: 'contain',
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'relative',
  },
  imgContainer2: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'absolute',
    top: 0,
    height: '100%',
  },
  issuingFeeContainer: {
    width: '100%',
  },
});
