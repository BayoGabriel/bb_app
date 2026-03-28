import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const notify_card_styles = StyleSheet.create({
  itemContainer: {
    width: '100%',
    gap: 11.15,
    backgroundColor: COLORS.snowWhite,
    padding: 14,
    borderRadius: 16,
  },
  leadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trailingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botttomContainer: {
    marginTop: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  iconWrapper: {
    width: 22,
    height: 22,
    borderRadius: 200,
    backgroundColor: COLORS.steelBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconNot: {
    width: 8,
    height: 8,
  },

  iconAdvNot: {
    width: 8,
    height: 8,
  },

  icon: {
    width: 28,
    height: 28,
    resizeMode: 'cover',
  },

  title: {
    fontSize: SIZES.miniSmall,
    color: COLORS.midnightBlue,
    fontWeight: '500',
  },

  titleRead: {
    fontSize: SIZES.miniSmall,
    color: COLORS.steelBlueOpaces,
    fontWeight: '500',
  },

  dateStyle: {
    fontSize: SIZES.small,
    color: COLORS.midnightBlue,
    marginLeft: 8,
    fontWeight: '400',
    // lineHeight: 17
  },

  dateStyleRead: {
    fontSize: SIZES.small,
    color: COLORS.lightBlackOpaces,
    marginLeft: 8,
    fontWeight: '400',
    // lineHeight: 17
  },

  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  buttonTitle: {
    color: COLORS.Primary,
    fontSize: SIZES.small,
    fontWeight: '400',
  },
});

export const announcement_view_styles = ScaledSheet.create({
  parent: {
    width: '100%',
    backgroundColor: COLORS.white,
  },

  contentWrapper: {
    width: '100%',
    height: '100%',
    padding: 20,
  },

  appStyle: {
    paddingHorizontal: '20@s',
  },

  flatContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@s',
  },

  flatInnerContainer: { paddingBottom: 100 },

  dataContainerFooterStyle: {},

  LoaderState: {
    zIndex: 300,
  },

  viewAlign: {
    marginBottom: 10,
    zIndex: 10,
  },

  viewAllAlign: {
    width: '100%',
    gap: 6,
    backgroundColor: COLORS.silverCloud,
    padding: '14@s',
    borderRadius: '16@s',
  },
  leadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trailingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botttomContainer: {
    marginTop: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  icon: {
    width: '32@s',
    height: '32@s',
    resizeMode: 'contain',
  },
  title: {
    fontSize: SIZES.miniSmall,
  },

  dateStyle: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    marginLeft: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  buttonTitle: {
    color: COLORS.Primary,
    fontSize: SIZES.small,
  },
});
