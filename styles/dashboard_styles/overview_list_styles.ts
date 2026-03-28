import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const overview_list_style = ScaledSheet.create({
  detailsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: '10@ms',
    width: '70%',
  },

  recentStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.greyBlue,
    fontWeight: '400',
  },

  description: {
    gap: 4,

    // backgroundColor: '#000'
  },

  image: {
    width: 38,
    height: 38,
  },
  containerStyle: {
    backgroundColor: COLORS.white,
    width: '48%',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    paddingVertical: '10@ms',
    marginBottom: 15,
  },

  descriptiontitle: {
    color: COLORS.midnightBlue,
    fontWeight: 500,
    fontSize: SIZES.xSmall,
  },

  descriptionAmountStyle: {
    color: COLORS.black,
    fontSize: SIZES.xlSmall,
    fontWeight: '700',
    width: '100%',
  },
});
