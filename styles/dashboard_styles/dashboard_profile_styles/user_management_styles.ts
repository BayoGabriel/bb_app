import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const add_user_management_styles = StyleSheet.create({
  btn: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: COLORS.primaryBlack,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  mainContainer: {
    width: '100%',
    marginHorizontal: 'auto',
    flexDirection: 'column',
    gap: SIZES.xSmall,
  },
  textContainer: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 7,
    backgroundColor: COLORS.white,
    width: '100%',
  },
  firstTextStyle: {
    fontSize: SIZES.large,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  secondTextStyle: {
    color: COLORS.grey,
    fontSize: SIZES.medium,
    fontWeight: '400',
  },

  rolesContainer: {
    flexDirection: 'column',
    gap: SIZES.xSmall,
    padding: SIZES.miniSmall,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.small,
    borderWidth: 1,
    borderColor: COLORS.snowWhite,
    marginHorizontal: SIZES.small,
  },
  rolesTitle: {
    fontSize: SIZES.medium,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },

  container: {
    flexDirection: 'column',
    gap: 16,
    backgroundColor: COLORS.white,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.snowWhite,
  },

  title: {
    fontSize: SIZES.medium,
    fontWeight: '500',
    color: COLORS.midnightBlue,
  },

  infoContainer: {
    flexDirection: 'row',
    gap: SIZES.xSmall,
    alignItems: 'center',
    marginTop: SIZES.xSmall,
  },

  description: {
    fontSize: SIZES.small,
    fontWeight: 400,
    color: COLORS.grey,
  },

  infoIconContainer: {
    width: SIZES.medium,
    height: SIZES.medium,
  },
});
