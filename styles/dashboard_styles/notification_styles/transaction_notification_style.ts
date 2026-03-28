import { COLORS } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export const transaction_notification_styles = StyleSheet.create({
  parent: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.white,
  },

  appStyle: {
    paddingHorizontal: 20,
  },

  flatContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
  },

  flatInnerContainer: { paddingBottom: 230 },

  dataContainerFooterStyle: {},

  LoaderState: {
    zIndex: 300,
  },

  viewAlign: {
    marginBottom: 10,
    zIndex: 10,
  },

  viewAllAlign: {
    width: '100%',
    zIndex: 10,
  },
});
