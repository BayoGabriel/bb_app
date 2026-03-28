import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export const document_request_media_permissions =
  async (): Promise<boolean> => {
    try {
      // Request camera and media library permissions
      const cameraPermission =
        await ImagePicker.requestCameraPermissionsAsync();
      const mediaPermission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      // Check if both permissions are granted
      if (
        cameraPermission.status !== 'granted' ||
        mediaPermission.status !== 'granted'
      ) {
        Alert.alert('Sorry, we need camera and media permissions to proceed.');
        return false;
      }

      return true;
    } catch (error: any) {
      Alert.alert('Error requesting permissions: ' + error?.message);
      return false;
    }
  };

export const document_pick_image = async (
  type: 'camera' | 'gallery',
  onImageSelected: (uri: string) => void
) => {
  try {
    const options: ImagePicker.ImagePickerOptions = {
      cameraType: ImagePicker.CameraType.back,
      allowsEditing: false,
      aspect: [1, 1],
      quality: 1,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    };

    let result: ImagePicker.ImagePickerResult;

    if (type === 'camera') {
      result = await ImagePicker.launchCameraAsync(options);
    } else {
      result = await ImagePicker.launchImageLibraryAsync(options);
    }

    if (!result.canceled && result.assets.length > 0) {
      onImageSelected(result.assets[0].uri);
    }
  } catch (error: any) {
    Alert.alert('Error selecting image: ' + error?.message);
  }
};
