import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const custom_date_model_style = StyleSheet.create({
  ComponentStyle: {
    paddingVertical: 20,
    borderRadius: 34,
    // alignItems: 'center',
    justifyContent: 'space-between',
    height: 350,
    // backgroundColor: 'yellow',
    margin: 10,
    marginBottom: 20,
  },

  firstRow: {
    // alignItems: 'center'
    // backgroundColor: 'pink',
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  iconTopSpace: {
    position: 'relative',
  },

  iconBody: {
    position: 'absolute',
    right: 0,
  },

  reviewStyle: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: SIZES.xmedium,
    fontWeight: '500',
  },

  contentContainer: {
    gap: 28,
  },

  contentWrapper: {
    gap: 24,
  },

  dateWrapper: {
    gap: 8,
  },

  startDataTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.midnightBlue,
  },

  startDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.Secondary,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
  },

  startDateTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.steelBlue,
  },

  datePicker: {
    height: 210,
    marginTop: -10,
  },

  button: {
    width: '48%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginTop: 0,
    marginBottom: 15,
    backgroundColor: COLORS.Primary,
  },

  pickerButton: {
    paddingHorizontal: 20,
  },

  buttonText: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.white,
  },

  bottonbottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
