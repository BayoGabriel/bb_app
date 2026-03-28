import { COLORS } from '@/constants/Colors';
import { ScaledSheet } from 'react-native-size-matters';

export const template_style = ScaledSheet.create({
  container: {
    paddingTop: '50@s',
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@s',
    justifyContent: 'space-between',
    paddingBottom: '20@s',
  },
});

export const tab_template_style = ScaledSheet.create({
  container: {
    // paddingTop: '50@s',
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.snowWhite,
    paddingHorizontal: '20@s',
    justifyContent: 'space-between',
    paddingBottom: '20@s',
  },
});
