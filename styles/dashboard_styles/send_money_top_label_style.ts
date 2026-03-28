import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

const send_money_top_label_style = ScaledSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 10,
    marginTop: 20,
    width: '100%',
  },

  containerContent: {
    // backgroundColor: COLORS.milkColor,
    backgroundColor: '#F5FAFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    width: '100%',
  },

  containerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  containerWrapperImageWrapper: {
    width: 105,
    // height: 24,
    backgroundColor: '#F2F4F7',
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 200,
  },

  containerWrapperImage: { width: 16, height: 16 },

  containerWrapperTitle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.Primary,
  },
  accountNoStyle: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
  nameTextStyle: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.Primary,
    textTransform: 'uppercase',
  },
  containerIndicator: {
    width: 25,
    height: 22,
    backgroundColor: COLORS.Primary,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  containerIndicatorTitle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.white,
  },
});

export default send_money_top_label_style;
