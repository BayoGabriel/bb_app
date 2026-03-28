import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { modalRefSheet } from '@/types/general_types/general_type';
import { Camera } from 'expo-camera';
import React, { JSX } from 'react';
import { Text, View } from 'react-native';

const getFaceDataView = (
  faceDetector: string,
  faceData: any[]
): JSX.Element => {
  if (faceDetector === 'detect' && faceData?.length > 0) {
    return (
      <>
        {faceData.map((_, index) => (
          <View key={index} style={profile_selfie_styles.faces} />
        ))}
      </>
    );
  }

  return (
    <View style={profile_selfie_styles.noFaceContainer}>
      <Text style={profile_selfie_styles.noFaceDetected}>
        Please take a selfie with a smile. Your face must be very visible.
      </Text>
    </View>
  );
};

export default getFaceDataView;

export const getFileType = (filePath: string): string => {
  if (!filePath) return 'image/jpeg'; // Default to image/jpeg if no filePath

  const fileExtension = filePath.split('.').pop()?.toLowerCase(); // Extract extension

  const mimeTypes: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    mp3: 'audio/mpeg',
    mp4: 'video/mp4',
  };

  return mimeTypes[fileExtension || ''] || 'image/jpeg'; // Fallback to default
};

export const createFilePayload = (filePath: string) => {
  if (!filePath) return null;

  return {
    name: filePath.slice(filePath.lastIndexOf('/') + 1), // Extract filename
    type: getFileType(filePath), // Determine file type
    uri: filePath, // File URI
  };
};

export const prepareFormData = (filePath: string): FormData => {
  const formData = new FormData();
  const filePayload = createFilePayload(filePath);

  if (filePayload) {
    formData.append('image', filePayload as any); // Adjust based on API requirements
  }

  return formData;
};

export const handleFileUpload = (
  loaderRef: modalRefSheet,
  savePictView: string
) => {
  loaderRef.current?.expand();

  const formData = prepareFormData(savePictView);

  // Now you can send `formData` via API call
  return formData;
};

const checkCameraPermission = async (): Promise<boolean> => {
  try {
    // const { status } = await Camera.getCameraPermissionsAsync();
    // console.log('status', status);

    // return status === 'granted';

    // First check current permission
    const { status } = await Camera.getCameraPermissionsAsync();

    if (status === 'granted') {
      return true;
    }

    // If not granted, request it
    const { status: newStatus } = await Camera.requestCameraPermissionsAsync();

    return newStatus === 'granted';
  } catch (error) {
    console.error('Error checking camera permission:', error);
    return false;
  }
};

export const handleCameraPermission = async (
  callback: (state: string) => void
) => {
  const hasPermission = await checkCameraPermission();

  if (hasPermission) {
    callback('detect');
  } else {
    console.warn('Camera permission not granted');
  }
};
