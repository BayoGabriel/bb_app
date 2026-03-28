import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_selection_modal_styles = StyleSheet.create({
  ComponentStyle: {
    paddingHorizontal: 20,
    borderRadius: 34,
    // alignItems: 'center',
    justifyContent: 'space-between',
    height: 500,
    // backgroundColor: 'yellow',
    marginBottom: 20,
    overflow: 'hidden',
  },

  firstRow: {
    marginBottom: 20,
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
    height: '100%',
  },

  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: SIZES.medium,
    fontWeight: '500',
  },

  leftIconStyle: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },

  textStyle: {
    textTransform: 'capitalize',
    fontSize: SIZES.xminiSmall,
    fontWeight: '500',
  },
});
