import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const verification_styles = ScaledSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  border: {
    backgroundColor: COLORS.grayBG,
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 5,
    fontSize: SIZES.xlSmall,
  },

  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
  },

  checkedCircleItem: {
    width: '15@ms',
    height: '15@ms',
    // Additional styling here
  },
  TextRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  titleStyle: {
    fontSize: SIZES.xlSmall,
    color: COLORS.greyBlue,
    fontWeight: '500',
  },

  descriptionStyle: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    textAlign: 'center',
    fontWeight: '400',
  },

  iconStyle: {
    width: '15@ms',
    height: '15@ms',
    resizeMode: 'contain',
  },

  topRightBox: {
    width: '50@ms',
    flexDirection: 'row',

    alignItems: 'flex-end',
  },
  styl1: { alignItems: 'flex-end' },

  addToListStyle: {
    color: COLORS.Primary,
    fontWeight: '600',
  },

  unkno: { justifyContent: 'flex-end' },
});
