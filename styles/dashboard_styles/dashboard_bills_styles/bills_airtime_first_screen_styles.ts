import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const bills_airtime_first_screen_styles = ScaledSheet.create({
  container: {
    paddingTop: '60@ms',
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
  },

  loadercontainer: { width: '100%', height: 100 },

  topBarStyle: {
    paddingHorizontal: '20@ms',
  },
  itemStyle: {
    backgroundColor: COLORS.darkWhite,
    paddingHorizontal: '20@ms',
    flex: 1,
  },
  topContainer: {
    marginTop: '20@ms',
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    padding: '10@ms',
    borderRadius: '10@ms',
  },

  top_Adv_Container: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: '10@ms',
    borderRadius: '10@ms',
  },

  selectServiceProviderStyle: {
    fontSize: SIZES.small,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },

  topBottomContainer: {
    marginTop: '20@ms',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: '20@ms',
    paddingHorizontal: '20@ms',
    borderRadius: '10@ms',
  },

  topContainerStyle: {
    gap: '0@ms',
  },

  containerState: {
    gap: '16@ms',
  },

  rowSpace: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowSpaces: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F2F2F3',
    width: '100%',
    paddingHorizontal: '14@ms',
    borderRadius: '24@ms',
  },
  rowContainer: {
    gap: '10@ms',
  },
  hspace: {
    marginVertical: '20@ms',
  },

  beneficiariesStyle: {
    flexDirection: 'row',
    gap: '20@ms',
  },
  beneficiariesStyleContainer: {
    marginTop: '5@ms',
    gap: '5@ms',
  },
  beneficiaryTitleStyles: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },
  beneficiaryDescriptionStyles: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },

  ComponentStyle: {
    height: '320@ms',
  },

  leftContainer: {
    width: '40%',
  },

  right_arrow_wrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  right_arrow_container: {
    width: '34%',
  },

  radioButtonContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: '30@s',
  },

  radioButtonLabel: {
    fontSize: SIZES.miniSmall,
    color: COLORS.steelBlue,
    fontWeight: '500',
  },
});
