import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const current_tire_styles = ScaledSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  textContainer: {
    gap: '4@ms',
  },
  currentTierTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '5@ms',
  },
  currentTierText: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: '#344054',
  },
  tierText: {
    fontSize: SIZES.xminiSmall,
    fontWeight: '600',
    backgroundColor: '#F9FAFB',
    paddingVertical: '4@ms',
    paddingHorizontal: '8@ms',
    borderRadius: '10@ms',
    // color:"#344054"
  },

  unlockText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  upgradeButton: {
    backgroundColor: COLORS.freeColor,
    paddingVertical: '5@ms',
    paddingHorizontal: '8@ms',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '6@ms',
  },

  upgradeTextButton: {
    fontSize: SIZES.xlSmall,
    fontWeight: '500',
    color: COLORS.Primary,
  },
});
