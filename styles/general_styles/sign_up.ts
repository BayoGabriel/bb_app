import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const sign_up_style = ScaledSheet.create({
  top: {
    flex: 0.95,
    gap: '30@ms',
  },

  topWrapper: {
    flex: 0.95,
    gap: '40@ms',
  },

  topContent: {
    gap: '12@ms',
  },

  bottomStyle: {
    marginBottom: '20@ms',
    gap: '40@ms',
  },
  row: {
    flexDirection: 'row',
    // justifyContent: 'center'
  },

  rowWrapperedWork: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  gapOne: {
    gap: '23@ms',
  },

  gapTwo: {
    gap: '15@ms',
  },

  gapTwoWrapper: {
    gap: '32@ms',
    marginTop: '10@ms',
  },

  gapTwoTitle: {
    gap: '10@ms',
  },

  logoIcon: {
    width: SIZES.normalLarge,
    height: SIZES.normalLarge,
  },

  advLogoIcon: {
    width: SIZES.normalLarge,
    height: SIZES.normalLarge,
    // borderRadius: 17.5
  },

  advLogoIconTextual: {
    width: SIZES.xmxmxlLarge,
    height: SIZES.normalLarge,
    resizeMode: 'contain',
    paddingHorizontal: 10,
    // borderRadius: 17.5
  },

  titleStyle: {
    fontSize: SIZES.large,
    color: COLORS.midnightBlue,
    fontWeight: '600',
  },

  subTitleStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },

  desciptionTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },

  bottomStyleWrapper: {
    gap: '20@ms',
  },

  conditionSelection: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    // gap: 8
  },

  checkBoxStyle: { borderWidth: 2, borderRadius: 6 },

  checkBoxAdditional: { borderRadius: 4 },

  termStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
    flexDirection: 'row',
    alignItems: 'center',
  },

  termStyleSelection: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.steelBlue,
    textAlign: 'center',
  },

  termStyleLink: {
    color: COLORS.Primary,
  },

  termStyleLinkSelect: {
    color: COLORS.Primary,
    fontWeight: '500',
  },
});

export default sign_up_style;
