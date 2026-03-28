import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

// Define the styles for the component using StyleSheet.create
export const circle_button_styles = ScaledSheet.create({
  top: {
    position: 'absolute',
    top: 0,
    zIndex: 10,
    // right: 10,
    right: 1,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  topStyle: {
    backgroundColor: COLORS.steelBlue,
  },

  button: {
    borderRadius: '50@ms',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // width: '60@s',
    // height: '60@s',
    // backgroundColor: '#F2F2F3',
    gap: '5@ms',
  },
  innerContainerStyle: {
    alignItems: 'center',
    gap: '10@ms',
    // backgroundColor: '#fff'
  },

  iconSizeStyle: {
    width: '25@ms',
    height: '25@ms',
    borderRadius: 100,
  },
  labelStyle: {
    fontWeight: '500',
    fontSize: SIZES.xlSmall,
    letterSpacing: 0.2,
    color: COLORS.midnightBlue,
  },
});
