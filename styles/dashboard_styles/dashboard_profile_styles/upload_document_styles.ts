import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const upload_document_styles = StyleSheet.create({
  container: { gap: 30 },

  containerWrapper: { height: 142 },

  containerWrapperColor: { borderColor: COLORS.lightBlack },

  containerNonSelectedColor: { borderColor: COLORS.Secondary },

  uploadText: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
  },

  uploadWrapper: {
    gap: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 10,
  },

  ComponentStateStyle: {
    height: 200,
  },

  ComponentStateIdStyle: { height: 300 },

  thirdRow: {
    alignItems: 'center',
    paddingHorizontal: 20,
    flexDirection: 'row',
    backgroundColor: COLORS.Secondary,
    padding: 10,
    width: '100%',
    borderRadius: 10,
  },

  size: { gap: 8 },

  secondRowTitle: {
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '600',
    gap: 10,
  },

  inputStyle: {
    fontSize: SIZES.medium,
    color: COLORS.steelBlue,
    height: 40,
    width: '100%',
    fontWeight: '500',
  },

  pic: {
    width: '100%',
    height: '60%',
    objectFit: 'contain',
  },

  picWrapper: {
    width: '100%',
    height: '85%',
    overflow: 'hidden',
    borderRadius: 8,
    gap: 20,
  },

  preveiwComponent: {
    gap: 10,
  },

  preveiwComponentOne: {},

  preveiwComponentOneText: {
    color: COLORS.white,
    fontSize: SIZES.medium,
    fontWeight: '400',
  },

  preveiwComponentOneTextOne: {
    color: COLORS.Primary,
    fontSize: SIZES.medium,
    fontWeight: '700',
  },

  preveiwComponentOneTextTwo: {
    color: COLORS.white,
    fontSize: SIZES.medium,
    fontWeight: '400',
  },
});
