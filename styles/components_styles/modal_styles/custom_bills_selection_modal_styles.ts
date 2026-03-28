import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_bills_selection_modal_styles = StyleSheet.create({
  ComponentStyle: {
    padding: 20,
    borderRadius: 34,
    // alignItems: 'center',
    justifyContent: 'space-between',
    height: 500,
    // backgroundColor: 'yellow',
    marginBottom: 20,
    overflow: 'hidden',
  },

  firstRow: {
    // alignItems: 'center'
    // backgroundColor: 'pink',
    marginBottom: 20,
    paddingHorizontal: 20,
    height: '100%',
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
    marginBottom: 30,
  },

  reviewStyle: {
    textAlign: 'center',
    // marginVertical: 10,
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
});
