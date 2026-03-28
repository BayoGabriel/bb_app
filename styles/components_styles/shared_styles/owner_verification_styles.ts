import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const owner_verification_style = ScaledSheet.create({
  MainContainerStyle: { paddingHorizontal: 0 },

  app_bar_styles: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

  buttonWrapperStyle: { paddingHorizontal: 20 },

  Container: {
    paddingHorizontal: 15,
    paddingBottom: 8,
    gap: 10,
  },

  dropdownHeader_container: {
    paddingHorizontal: 14,
    paddingVertical: 2,
    backgroundColor: COLORS.white,
    borderRadius: 10,
  },

  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    // Additional styling here
  },
  toggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    color: 'red',
    gap: 2,
    // Additional styling here
  },
  toggleText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    color: COLORS.RareBlue,
    gap: 10,
    // Additional styling here
  },
  dropdownTitle: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '500',
    // Additional styling here
  },
  dropdownIcon: {
    width: '20@ms',
    height: '20@ms',
    // Additional styling here
  },
  verificationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // Additional styling here
  },
  border: {
    backgroundColor: COLORS.cloudyWhite,
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 16,
    fontSize: SIZES.xSmall,
  },
  verifyText: {
    marginRight: 10,
    // Additional styling here
  },
  arrowRightItem: {
    width: '10@ms',
    height: '10@ms',
    // Additional styling here
  },
  checkedCircleItem: {
    width: '15@ms',
    height: '15@ms',
    // Additional styling here
  },
});
