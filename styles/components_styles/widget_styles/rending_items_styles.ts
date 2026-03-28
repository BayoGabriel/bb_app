import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const on_boarding_rending_item = StyleSheet.create({
  itemContainer: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 170,
  },

  itemText: {
    textAlign: 'left',
    fontSize: SIZES.xxllLarge,
    fontWeight: 'bold',
    marginBottom: 10,
    marginHorizontal: 20,
    color: COLORS.midnightBlue,
  },

  itemTextSub: {
    textAlign: 'left',
    fontSize: SIZES.xxllLarge,
    fontWeight: 'bold',
    marginBottom: 10,
    marginHorizontal: 20,
    color: COLORS.lightBlack,
  },

  itemDescription: {
    textAlign: 'left',
    fontSize: SIZES.medium,
    fontWeight: '400',
    // marginBottom: 10,
    marginHorizontal: 20,
    color: '#667085',
  },

  circleContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
