import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const image_and_text_and_icon_styles = ScaledSheet.create({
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
    width: '5@s',
    height: '10@ms',
  },

  styleIconStyle: {
    width: '24@ms',
    height: '24@ms',
  },
});
