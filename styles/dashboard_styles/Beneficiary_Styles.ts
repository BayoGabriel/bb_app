import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const beneficiary_styles = ScaledSheet.create({
  container: {
    paddingTop: 60,
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderColor: COLORS.lightGray,
    width: '90%',
    marginTop: 20,
    paddingBottom: 10,
    marginHorizontal: 'auto',
  },
  textInputStyle: {
    color: COLORS.greyBlue,
    fontSize: SIZES.xlmedium,
    fontWeight: '500',
    width: '90%',
  },

  topHeaderStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // width: '80%',
    // marginHorizontal: 20
    marginBottom: '20@s',
  },

  headerNavState: {
    // backgroundColor: COLORS.Primary,
    width: '33%',
    paddingVertical: '10@s',
    alignItems: 'center',
    borderRadius: '10@s',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.Primary,
  },

  headerNav: {
    // backgroundColor: COLORS.Primary,
    width: '33%',
    paddingVertical: '10@s',
    alignItems: 'center',
  },

  textIn: {
    color: COLORS.steelBlue,
    fontSize: SIZES.lminiSmall,
    fontWeight: '400',
  },

  searchIconStyle: {
    width: 18,
    height: 18,
  },
  topBarStyle: {
    paddingHorizontal: 20,
  },
  itemStyle: {
    backgroundColor: COLORS.darkWhite,
    paddingHorizontal: 20,
    flex: 1,
  },
  topContainer: {
    marginTop: 20,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 10,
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

  contentDetailsImage: { width: 30, height: 30, borderRadius: 15 },
});

export default beneficiary_styles;
