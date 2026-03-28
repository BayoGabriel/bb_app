import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_selection_image_modal = StyleSheet.create({
  ComponentStyle: {
    padding: 20,
    borderRadius: 34,
    justifyContent: 'space-between',
    height: 500,
    marginBottom: 20,
    overflow: 'hidden',
  },

  firstRow: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  containerItem: {
    paddingVertical: 10,
    width: '100%',
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },

  contentWrapper: {
    gap: 12,
    overflow: 'hidden',
    paddingBottom: 50,
    height: '90%',
    marginBottom: 30,
  },

  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: SIZES.xmedium,
    fontWeight: '500',
  },

  leftIconStyle: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  textStyle: {
    textTransform: 'capitalize',
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
  },

  flagIcon: {
    borderRadius: 15,
    width: 30,
    height: 30,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
