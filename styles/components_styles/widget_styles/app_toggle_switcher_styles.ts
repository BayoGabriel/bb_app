import { COLORS } from '@/constants/Colors';
import { ScaledSheet } from 'react-native-size-matters';

export const app_toggle_switcher_styles = ScaledSheet.create({
  outter: {
    width: '40@ms',
    height: 23,
    backgroundColor: COLORS.softLilacColor,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: '2@s',
  },

  inner: {
    width: '18@s',
    height: '18@s',
    backgroundColor: 'white',
    borderRadius: '15@s',
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectSwitcher: {
    justifyContent: 'flex-end',
    backgroundColor: COLORS.Primary,
  },

  nonSelectSwitcher: {
    backgroundColor: COLORS.softLilacColor,
    justifyContent: 'flex-start',
  },
});
