import { COLORS } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export const profile_selfie_comfirm_styles = StyleSheet.create({
  mainContainerComfirm: {
    marginTop: 10,
    gap: 16,
    marginBottom: 100,
    position: 'relative',
    flex: 1,
  },

  takeComfirmState: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
  },

  takeComfirmStateAdvanced: {
    position: 'absolute',
    bottom: 0,
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
    marginBottom: 30,
  },

  retake: {
    width: '47%',
    height: 50,
    backgroundColor: COLORS.lightBlueBackground,
  },

  comfirm: { width: '47%', height: 50 },
});
