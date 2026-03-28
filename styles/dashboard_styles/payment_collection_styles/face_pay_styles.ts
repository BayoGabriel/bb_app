import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Dimensions, StyleSheet } from 'react-native';

const { height } = Dimensions.get('window');
export const face_pay_styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    // justifyContent: 'center',
    // alignItems: 'center',
    position: 'relative',
    height: height,
    // flex: 1,
  },

  containerWrapper: {
    flex: 1,
    overflow: 'hidden',
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },

  camera: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },

  cameraView: {
    width: '100%',
    height: '100%',
  },

  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },

  cameraContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    width: 300,
    height: 300,
    borderRadius: 30,
    borderWidth: 10,
  },

  mainContainerWrapper: {
    paddingTop: 40,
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

  buttonWrapper: {
    position: 'absolute',
    bottom: '18%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  topWrapper: {
    position: 'absolute',
    top: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  middleWrapper: {
    position: 'absolute',
    top: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },

  buttonWrapperIndicator: {
    width: 74,
    height: 74,
    borderRadius: 370,
    backgroundColor: COLORS.Primary,
    borderWidth: 1,
    borderColor: COLORS.white,
  },

  text_stater: {
    textAlign: 'center',
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: '400',
  },

  text_top: {
    textAlign: 'center',
    color: COLORS.white,
    fontSize: SIZES.xmedium,
    fontWeight: '600',
  },
});
export const scan_and_pay_face_pay_styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 0,
  },
  detailContainer: {
    paddingHorizontal: 6,
  },
});
