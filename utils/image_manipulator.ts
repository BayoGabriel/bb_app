import * as ImageManipulator from 'expo-image-manipulator';

export async function prepareImage(base64: any) {
  const manipulated = await ImageManipulator.manipulateAsync(
    `${base64}`,
    [{ rotate: 0 }, { resize: { width: 640 } }],
    {
      compress: 0.8,
      format: ImageManipulator.SaveFormat.JPEG,
      base64: true,
    }
  );

  return manipulated.base64;
}
