import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const messages_view_styles = ScaledSheet.create({
  parent: {
    width: '100%',
    height: '100%',
  },

  appStyle: {
    paddingHorizontal: '20@s',
    backgroundColor: COLORS.white,
  },

  appAdvStyle: {
    paddingHorizontal: '20@s',
    backgroundColor: COLORS.white,
  },

  flatContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@s',
  },

  flatInnerContainer: { gap: '10@s' },

  itemContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: COLORS.snowWhite,
    padding: '10@s',
    borderRadius: '16@s',
  },
  leadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10@s',
  },
  trailingContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  icon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: SIZES.xminiSmall,
    marginBottom: 3,
  },
  subTitle: {
    fontSize: SIZES.xSmall,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },
  dateStyle: {
    fontSize: SIZES.xSmall,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },

  badge: {
    backgroundColor: COLORS.Primary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    width: 'auto',
    paddingHorizontal: 4,
  },

  badgeOne: { height: 16, width: 18 },

  badgeTwo: { height: 18, width: 22 },

  badgeThree: { height: 18, width: 26 },

  hideIcon: {
    width: '50@s',
    height: '40@s',
    justifyContent: 'center',
    alignItems: 'center',
  },

  clearText: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },
});
