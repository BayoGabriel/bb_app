import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const profile_selfie_styles = StyleSheet.create({
  mainContainer: { marginTop: 10, gap: 16, marginBottom: 100 },

  mainContainerClosed: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    borderWidth: 100,
    borderColor: '#6670855f',
  },

  textTitleStyle: {},

  containerOne: { gap: 5 },

  containerOneContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },

  containerOneContentIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 1,
  },

  containerOneContentText: {
    fontSize: SIZES.miniSmall,
    color: COLORS.lightBlack,
    fontWeight: '400',
    lineHeight: 16,
  },

  containerTwo: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  containerTwoContent: {
    borderWidth: 0.97,
    borderStyle: 'dashed',
    borderColor: COLORS.midnightBlue,
    width: 230,
    height: 230,
    borderRadius: 115,
    justifyContent: 'center',
    alignItems: 'center',
    // padding: 10,
    // borderRadius: 700
  },

  containerTwoContentWrapper: {
    height: 200.68,
    width: 148.09,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    overflow: 'hidden',
  },

  containerTwoImage: { height: 207.68, width: 155.09 },

  camera: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  faces: {
    backgroundColor: 'transparent',
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
  },

  desc: {
    fontSize: SIZES.large,
  },

  noFaceContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    marginTop: 20,
  },

  noFaceDetected: {
    color: COLORS.white,
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
  },

  mainContainerWrapper: {
    paddingTop: 5,
    flex: 1,
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 20,
    position: 'relative',
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  transparentCircle: {
    // Ensuring the border covers the entire screen
    borderColor: 'rgba(0, 0, 0, 0.5)',
    backgroundColor: 'transparent',
  },

  buttonWrapper: {
    position: 'absolute',
    bottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonWrapperIndicator: {
    width: 74,
    height: 74,
    borderRadius: 370,
    backgroundColor: COLORS.Primary,
    borderWidth: 1,
    borderColor: COLORS.white,
  },

  pic: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  picWrapper: {
    width: '100%',
    height: '85%',
    overflow: 'hidden',
    borderRadius: 8,
  },
});
