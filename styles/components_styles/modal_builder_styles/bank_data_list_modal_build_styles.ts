import { COLORS } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export const bank_data_list_modal_build_styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  input: {
    height: 40,
    flex: 1,
    paddingLeft: 8,
    backgroundColor: COLORS.Secondary,
  },
  searchIcon: {
    marginRight: 8,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderColor: COLORS.Secondary,
    borderWidth: 1,
    paddingLeft: 14,
    backgroundColor: COLORS.Secondary,
    borderRadius: 16,
    paddingVertical: 2,
    // marginHorizontal: 10
  },
  ComponentStyle: {
    padding: 20,
    borderRadius: 34,
    // alignItems: 'center',
    justifyContent: 'space-between',
    height: '90%',
    // backgroundColor: 'yellow',
    // marginBottom: 20
  },

  firstRow: {
    // alignItems: 'center'
    // backgroundColor: 'pink',
    width: '100%',
    height: '90%',
    marginBottom: 20,
  },
  containerItem: {
    paddingVertical: 7,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomColor: COLORS.SenseBorder,
    borderBottomWidth: 1,
    // backgroundColor: 'red'
    // height: 200,
    // marginBottom: 20
  },

  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
  },

  contentDetailsImage: { width: 30, height: 30, borderRadius: 15 },
});
