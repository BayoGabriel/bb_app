import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const app_image_with_content_styles = StyleSheet.create({
  contentDetails: {
    width: '100%',
    // justifyContent: 'center',
    // alignItems: 'center'
  },

  contentDetailsWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4.5,
    backgroundColor: COLORS.white,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 15,
  },

  contentDetailsImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
  },

  contentDetailsTextContainer: {
    gap: 2,
  },

  contentDetailsTextOne: {
    fontSize: SIZES.xmedium,
    fontWeight: '500',
    color: COLORS.darkText,
  },

  contentDetailsTextTwo: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
});
