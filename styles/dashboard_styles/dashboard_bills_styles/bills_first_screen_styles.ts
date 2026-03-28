import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const bills_first_screen_styles = ScaledSheet.create({
  container: {
    paddingTop: '60@ms',
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
  },

  topBarStyle: {
    paddingHorizontal: '20@ms',
  },

  itemStyle: {
    paddingHorizontal: '20@ms',
  },

  mainContainer_Style: {
    // backgroundColor: COLORS.white,
    backgroundColor: COLORS.darkWhite,
    paddingHorizontal: '0@ms',
  },
  mainContainer_Style_White: {
    backgroundColor: COLORS.white,
    paddingHorizontal: '0@ms',
  },

  main_Container_Style: {
    backgroundColor: COLORS.newBlack,
    paddingHorizontal: '0@ms',
  },

  main_advanced_Container_Style: {
    // backgroundColor: COLORS.newBlack,
    paddingHorizontal: '0@ms',
    paddingTop: 0,
  },

  app_bar_main_Styles: {
    backgroundColor: COLORS.white,
    // paddingHorizontal: '20@ms',
    // paddingVertical: '2@ms',
    paddingBottom: '2@ms',
  },

  app_bar_main_adv_Styles: {
    paddingHorizontal: '20@ms',
    paddingVertical: '2@ms',
  },

  app_bar_main_adv_others_Styles: {
    paddingHorizontal: '10@ms',
    paddingVertical: '2@ms',
  },

  topContainer: {
    marginTop: '20@ms',
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    padding: '10@ms',
    borderRadius: '10@ms',
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: '10@ms',
    paddingHorizontal: '10@ms',
    paddingBottom: '10@ms',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkWhite,
  },
  rowContainerDeactiveBorder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '10@ms',
    marginVertical: '10@ms',
  },

  rowSpace: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10@ms',
  },

  beneficiaryTitleStyles: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  iconStyle: {
    width: '5@ms',
    height: '10@ms',
  },

  styleIconStyle: {
    width: '30@ms',
    height: '30@ms',
  },
});
