import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const manage_business_modal_styles = StyleSheet.create({
  modalContainer: {
    alignSelf: 'center',
    width: '95%',
    marginHorizontal: 10,
    marginBottom: 30,
    borderRadius: 15,
  },

  wrapper: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    color: COLORS.primaryBlack,
    fontSize: SIZES.xmedium,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 10,
  },

  listContainer: {
    paddingBottom: 20,
    gap: 4,
    height: '63%',
    overflow: 'hidden',
  },

  buttonWrapper: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
  },

  button: {
    backgroundColor: COLORS.buttonFaintBGColor,
  },

  disabledButton: {
    opacity: 0.5,
  },
});
