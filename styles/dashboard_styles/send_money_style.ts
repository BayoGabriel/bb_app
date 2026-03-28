import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const send_money_style = ScaledSheet.create({
  bodyContainer: {
    paddingHorizontal: 0,
  },

  containerStyle: { height: '100%', position: 'relative' },

  bodyContentWrapper: {
    backgroundColor: COLORS.snowWhite,
    // backgroundColor: "red",
    // paddingHorizontal: 20,
    paddingBottom: 20,
    // paddingHorizontal: 20,
  },

  bodyContentAdvWrapper: {
    flex: 1,
    backgroundColor: COLORS.white,
    // backgroundColor: "red",
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 20,
    // paddingHorizontal: 20,
  },

  container: {
    paddingTop: 60,
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
  },

  topBarStyle: {
    paddingHorizontal: 20,
  },
  itemStyle: {
    backgroundColor: COLORS.darkWhite,
    paddingHorizontal: 20,
    // flex: 1,
  },

  topAdvContainer: {
    marginTop: 30,
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginBottom: 30,
  },

  botton_container_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  botton_container: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderTopLeftRadius: 10,
    borderTopEndRadius: 10,
  },

  botton_container_selected: {
    backgroundColor: COLORS.steelBlue,
  },

  botton_container_unselected: { backgroundColor: COLORS.white },

  botton_container_text: { fontSize: SIZES.miniSmall, fontWeight: '500' },

  botton_container_text_selected: {
    color: COLORS.white,
  },

  botton_container_text_unselected: { color: COLORS.steelBlue },

  topContainer: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },

  topAdvLevelContainer: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
  },

  topAdvLevelContainerWrapper: {
    flexDirection: 'column',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
    gap: 10,
  },

  bankSelectionContainer: {
    marginVertical: 2,
  },

  recentStyle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.steelBlue,
  },

  labelStyle: {
    fontSize: SIZES.xlSmall,
  },
  beneficiaryTitleContainer: {
    marginVertical: 10,
  },
  viewMoreContainer: {
    marginVertical: 10,
    alignItems: 'center',
  },
  loaderStyle: {
    height: 240.23,
  },

  DetailsStyle: {
    height: 260,
  },

  DetailsStylebenSaved: {
    height: 200,
  },

  ImageStyle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    // objectFit: 'cover'
  },

  ImageStyleAdv: { width: 30, height: 30, borderRadius: 15 },

  contentDetailsImage: { width: 30, height: 30, borderRadius: 15 },

  containerContent: {
    backgroundColor: COLORS.netWork,
  },

  containerOthersContent: {
    backgroundColor: COLORS.billsBanner,
  },

  containerWrapperImageWrapper: {
    backgroundColor: COLORS.faintWork,
  },

  button_bottom: {
    // position: 'absolute',
    // bottom: '5%',
    marginTop: 15,
    width: '100%',
    paddingHorizontal: 20,
  },
});

export default send_money_style;
