import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const row_label_styles = StyleSheet.create({
  rowSpace: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    // paddingBottom: 10,
    // borderBottomWidth: 1,
    // borderBottomColor: COLORS.darkWhite
  },

  beneficiaryTitleStyles: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },

  rowContainerDeactiveBorder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  styleIconStyle: {
    width: 20,
    height: 20,
  },
  iconStyle: {
    width: 10,
    height: 10,
  },
});
