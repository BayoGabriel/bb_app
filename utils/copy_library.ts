import * as Clipboard from 'expo-clipboard';
import { Platform } from 'react-native';
import Toast from 'react-native-root-toast';

export const copy_to_clipboard = async (item: any) => {
  await Clipboard.setStringAsync(item);
};

export const toast_ios_copied = async (text: any) => {
  if (Platform.OS === 'ios') {
    await Toast.show(text, {
      duration: Toast.durations.LONG,
      position: -100,
      shadow: false,
      visible: true,
      animation: true,
      hideOnPress: true,
      delay: 0,
    });
  }
};
