import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

// Styles for the TierIncreamentalLevel component
export const tier_increamental_level_styles = ScaledSheet.create({
  container: {
    width: '100%',
    padding: 2,
    zIndex: 5,
    gap: 14,
  },

  progress_container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
    maxWidth: '100%',
    width: '100%',
    flexDirection: 'row',
  },

  progress_state: {
    position: 'absolute',
    left: '0%',
    height: 6,
    zIndex: 10,
    width: '53%',
    backgroundColor: COLORS.Primary,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  },

  beginningPoint: {
    width: '0%',
  },

  startingPoint: {
    width: '0%',
  },

  halfPoint: { width: '52.5%' },

  endingPoint: {
    width: '100%',
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
  },

  progress_state_normal: {
    position: 'absolute',
    left: '0%',
    height: 6,
    zIndex: 1,
    width: '100%',
    backgroundColor: COLORS.transparentAquaBlue,
    borderRadius: 100,
  },

  circleWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: 13,
    zIndex: 15,
  },

  current: {
    backgroundColor: COLORS.Primary,
  },

  LevelIndicator: {
    width: 4,
    backgroundColor: COLORS.white,
    height: 6,
    zIndex: 5,
  },

  LevelIndicatorBeginning: {
    zIndex: 5,
  },

  LevelIndicatorEnding: {
    zIndex: 5,
  },

  levelText: {
    fontSize: SIZES.xlSmall,
    color: COLORS.lightBlack,
  },

  levelTextShift: {
    marginLeft: 25,
  },

  levelTextCenter: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
  },

  levelTextDecorator: {
    position: 'relative',
    width: 56,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Primary,
    borderRadius: 4,
    borderTopLeftRadius: 0,
  },

  levelTextDecoratorText: {
    fontSize: SIZES.xlSmall,
    color: COLORS.white,
  },

  levelTextDecoratorIcon: {
    position: 'absolute',
    top: -16.6,
    left: 0,
  },

  levelTextDecoratorCenter: {
    position: 'relative',
    width: 56,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Primary,
    borderRadius: 4,
    marginLeft: 20,
  },

  levelTextDecoratorIcoCenter: {
    position: 'absolute',
    top: -16.6,
  },

  levelTextDecoratorRight: {
    position: 'relative',
    width: 56,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Primary,
    borderRadius: 4,
    borderTopRightRadius: 0,
  },

  levelTextDecoratorIconRight: {
    position: 'absolute',
    top: -16.6,
    right: 0,
  },
});
