import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const profile_description_text_component_style = StyleSheet.create({
  mainContainer: { marginTop: 10, gap: 16, marginBottom: 100 },

  textContainerStyle: {
    gap: 15,
  },

  textTitleStyle: {
    fontSize: SIZES.xlmedium,
    fontWeight: '700',
    color: COLORS.midnightBlue,
  },

  subTextTitleStyle: {
    fontSize: SIZES.lminiSmall,
    fontWeight: '400',
    color: COLORS.midnightBlue,
    lineHeight: 24,
  },

  mainContainerComfirm: { marginBottom: 300 },

  maxContainer: { backgroundColor: COLORS.white },

  subContentContainer: {
    backgroundColor: COLORS.Secondary,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 17,
    paddingBottom: 10,
    gap: 15,
  },

  subContentContainHeader: {
    color: COLORS.primaryBlack,
    fontWeight: '500',
    fontSize: 16,
  },

  subContentContainOne: {
    color: COLORS.steelBlue,
    fontWeight: '400',
    fontSize: 12,
  },

  subContentContainTwo: {
    color: COLORS.greyBlue,
    fontWeight: '500',
    fontSize: 14,
  },

  BusinessAddressEdit: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 4,
    padding: 10,
  },

  BusinessAddressEditText: {
    color: COLORS.midnightBlue,
    fontWeight: '500',
    fontSize: 12,
  },

  BusinessAddressEditImage: {
    width: 20,
    height: 20,
  },
});
