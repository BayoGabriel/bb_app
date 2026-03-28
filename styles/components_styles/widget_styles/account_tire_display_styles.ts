import { COLORS } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

// Styles for the AccountTierDisplay component
export const account_tire_display_styles = StyleSheet.create({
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
    backgroundColor: COLORS.Primary,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  },

  beginningPoint: {
    width: '0%',
  },

  startingPoint: {
    width: '33.3%',
  },

  halfPoint: {
    width: '50.6%',
  },

  endingPoint: {
    width: '100%',
  },

  progress_state_normal: {
    position: 'absolute',
    left: '0%',
    height: 6,
    zIndex: 1,
    width: '100%',
    backgroundColor: COLORS.PrimaryOpacity,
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
});
