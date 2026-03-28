import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const empty_container_styles = ScaledSheet.create({
  container: {
    marginVertical: 40,
    alignItems: 'center',
  },
  documStyle: {
    width: '30@ms',
    height: '30@ms',
    marginVertical: 5,
  },
  Econtainer: {
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    width: '70%',
  },

  subt: {
    marginTop: 5,
    color: '#667085',
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },
});
