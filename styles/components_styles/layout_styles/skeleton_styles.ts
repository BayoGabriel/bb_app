import { StyleSheet } from 'react-native';

export const Skeleton_Styles = StyleSheet.create({
  Skeleton: { backgroundColor: 'rgba(248,248,248,70)' },
  shape: {
    justifyContent: 'center',
    height: 250,
    width: 250,
    borderRadius: 25,
    marginRight: 10,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  padded: {
    padding: 16,
  },
});
