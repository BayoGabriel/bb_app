import * as FileSystem from 'expo-file-system';

export const getBase64FromUri = async (
  fileUri: string,
  extension: string
): Promise<string> => {
  try {
    const base64 = await FileSystem.readAsStringAsync(fileUri, {
      encoding: 'base64',
    });

    return base64;
  } catch (error) {
    console.error('Error reading file as base64:', error);
    throw error;
  }
};

export async function uriToBase64(
  uri: string,
  withMime: boolean = false
): Promise<string> {
  try {
    // 1. Fetch the file into a blob
    const response = await fetch(uri);
    const blob: Blob = await response.blob();

    // 2. Convert blob → base64 using FileReader
    const reader = new FileReader();

    return await new Promise<string>((resolve, reject) => {
      reader.onerror = () => reject(new Error('File reading failed'));

      reader.onloadend = () => {
        const result = reader.result;
        if (!result || typeof result !== 'string') {
          return reject(new Error('Failed to convert to base64'));
        }

        // result is already `data:[mime];base64,...`
        resolve(withMime ? result : result.split(',')[1]);
      };

      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error('Error converting URI to Base64:', err);
    throw err;
  }
}
