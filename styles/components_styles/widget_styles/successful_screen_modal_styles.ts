import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const successful_screen_modal_styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    flex: 0.87,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },

  top: {
    flex: 0.3,
    alignItems: 'center',
    gap: 30,
  },

  bottomStyle: {
    marginBottom: 20,
  },

  spacingStyle: {
    marginVertical: 10,
  },

  desciptionTitle: {
    color: '#667085',
    fontSize: SIZES.medium,
    fontWeight: '400',
    // lineHeight: 22
  },

  otpContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  imageStyle: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
});
