import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const image_upload_container_styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: 'dashed',
    width: '100%',
    height: 120,
    borderRadius: 10,
    borderColor: COLORS.Secondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  contentWrapper: {
    // flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    overflow: 'hidden',
    // backgroundColor: "red",
    // borderWidth: 1,
    // borderStyle: "dashed",
    // borderRadius: 10,
  },

  uploadIconAndTextContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.inputColor,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    gap: 10,
    width: '100%',
  },

  imageContainer: { width: 46, height: 47 },

  fontState: {
    fontSize: SIZES.miniSmall,
    color: COLORS.Primary,
    fontWeight: '600',
  },
  subTextStyles: {
    fontSize: SIZES.small,
    color: COLORS.Primary,
  },

  imageUpload: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});
