import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

export const share_image_data = async (viewRef: any) => {
  try {
    // const { status } = await Permissions.getAsync(Permissions.MEDIA_LIBRARY);

    if (!viewRef.current) {
      return;
    }

    const url = await captureRef(viewRef.current, {
      quality: 1,
      format: 'png',
      // result: 'base64'
    });

    // const url = await viewRef.current.capture()

    if (!url) {
      return;
    }

    await Sharing.shareAsync(url);
  } catch (error) {}
};
