import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

// Styles
export const notification_bottom_styles = StyleSheet.create({
  ComponentStyle: {
    paddingHorizontal: 20,
    borderRadius: 34,
    height: '88%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  firstRow: {
    // marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  reviewStyle: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: SIZES.large,
    // textTransform: 'capitalize'
  },

  desciptionStyle: {
    fontSize: SIZES.miniSmall,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
    marginVertical: 10,
  },

  iconStyle: {
    width: SIZES.xxxlLarge,
    height: SIZES.xxxlLarge,
    resizeMode: 'cover',
  },
});
