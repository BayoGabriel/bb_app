import { COLORS } from '@/constants/Colors';
import { ScaledSheet } from 'react-native-size-matters';

export const profile_global_styles = ScaledSheet.create({
  bodyContainer: {
    paddingHorizontal: '0@ms',
  },

  bodyMainContainer: {
    backgroundColor: COLORS.snowWhite,
    paddingHorizontal: '0@ms',
  },

  bodyContentWrapper: {
    backgroundColor: COLORS.snowWhite,
    paddingBottom: '20@ms',
  },

  appBarStyle: {
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '5@ms',
  },

  mainProfileContainer: {
    width: '100%',
    gap: '33@ms',
    backgroundColor: COLORS.snowWhite,
    padding: '20@ms',
  },
  mainContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: '20@ms',
  },

  mainContainerFree: {
    paddingTop: '60@ms',
    flex: 1,
    backgroundColor: COLORS.white,
    width: '100%',
  },

  topSeenContainer: {
    width: '100%',
    gap: '33@ms',
    backgroundColor: COLORS.Secondary,
  },

  topSingleContainer: {
    width: '100%',
    gap: '28@ms',
    backgroundColor: COLORS.white,
    padding: '15@ms',
    borderRadius: '8@ms',
    overflow: 'hidden',
  },

  flexBetweenAlignBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },

  scrollWrapperStyle: {
    flex: 1,
    position: 'relative',
  },
});
