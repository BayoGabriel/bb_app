import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';
import { captureRef } from 'react-native-view-shot';

/**
 * Reusable function to capture a ScrollView, convert to PDF, and share.
 * @param captureFn Function that captures the ScrollView and returns an image URI
 * @param options Optional settings like page width, height, and PDF file name
 */
export const share_PDF = async (
  viewRef: any,
  options?: {
    width?: number; // points
    height?: number; // points
    fileName?: string;
  },
) => {
  try {
    if (!viewRef?.current) throw new Error('Invalid viewRef');

    // Capture the ScrollView content as an image
    const uri = await capture_scroll_view_as_image(viewRef);

    // Convert the captured image to Base64
    const base64Image = await convert_image_to_base64(uri);

    // Create HTML content with embedded image
    const htmlContent = `<html><body><img src="data:image/png;base64,${base64Image}" width="100%" height="auto" /></body></html>`;

    // Default page size (8.5 x 11 inches in points)
    const pageWidth = options?.width ?? 612;
    const pageHeight = options?.height ?? 900;
    const fileName = options?.fileName ?? 'document.pdf';

    // Convert HTML to PDF
    const pdf = await Print.printToFileAsync({
      html: htmlContent,
      width: pageWidth,
      height: pageHeight,
    });

    // Share the PDF document
    await Sharing.shareAsync(pdf.uri, {
      UTI: '.pdf',
      mimeType: 'application/pdf',
      //   dialogTitle: fileName,
    });
  } catch (error) {
    console.error('sharePDF error:', error);
    Alert.alert('Error', 'Failed to share PDF');
  }
};

const convert_image_to_base64 = async (uri: any) => {
  const response = await fetch(uri);
  const blob = await response.blob();
  const base64: any = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.readAsDataURL(blob);
  });
  return base64.split(',')[1]; // Remove data URL prefix
};

const capture_scroll_view_as_image = async (viewRef: any) => {
  try {
    const url = await captureRef(viewRef.current, {
      quality: 1,
      format: 'png',
      // result: 'base64'
      //   result: 'tmpfile',
    });

    return url;
  } catch (error) {}
};

export const share_view_as_PDF = async (
  viewRef: any,
  options?: { fileName?: string },
) => {
  try {
    if (!viewRef?.current) throw new Error('Invalid viewRef');

    const imageUri = await captureRef(viewRef.current, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });

    // const contentBase64 = await fileToBase64(imageUri);

    // Prepare PDF path in cache directory
    const fileName = options?.fileName ?? 'document.pdf';
    const pdfUri = `${FileSystem.cacheDirectory}${fileName}`;

    // ⚡ Use legacy copyAsync to "rename" the file as PDF
    await FileSystem.copyAsync({
      from: imageUri,
      to: pdfUri,
    });

    // Share PDF
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Error', 'Sharing is not available on this platform');
      return;
    }

    await Sharing.shareAsync(pdfUri, {
      mimeType: 'application/pdf',
      UTI: '.pdf',
    });
  } catch (err) {
    console.error('shareViewAsPDF error:', err);
    Alert.alert('Error', 'Failed to share PDF');
  }
};

export const share_long_view_as_PDF = async (
  viewRef: any,
  options?: { fileName?: string },
) => {
  try {
    if (!viewRef?.current) throw new Error('Invalid viewRef');

    // 1️⃣ Capture the view as an image
    const imageUri = await captureRef(viewRef.current, {
      format: 'png',
      quality: 1,
      //   result: 'tmpfile', // file URI
    });

    // 2️⃣ Convert the captured image to Base64
    const base64Image = await fetch(imageUri)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          }),
      );

    // remove the data prefix (data:image/png;base64,)
    const base64 = base64Image.split(',')[1];

    // 3️⃣ Create HTML embedding the image
    // This will allow expo-print to split into multiple pages if too long
    const html = `
      <html>
        <head>
          <style>
            body { margin: 0; padding: 0; }
            img { width: 100%; height: auto; display: block; page-break-after: always; }
          </style>
        </head>
        <body>
          <img src="data:image/png;base64,${base64}" />
        </body>
      </html>
    `;

    // 4️⃣ Generate PDF using expo-print
    const pdfFileName = options?.fileName ?? 'document.pdf';
    const pdfFileUri = `${FileSystem.cacheDirectory}${pdfFileName}`;

    const pdf = await Print.printToFileAsync({
      html,
      width: 612,
      height: 900,
      base64: false,
    });

    // 5️⃣ Move PDF to cache directory with desired filename
    await FileSystem.copyAsync({ from: pdf.uri, to: pdfFileUri });

    // 6️⃣ Share PDF
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Error', 'Sharing is not available on this platform');
      return;
    }

    await Sharing.shareAsync(pdfFileUri, {
      mimeType: 'application/pdf',
      UTI: '.pdf',
    });
  } catch (err) {
    console.error('shareLongViewAsPDF error:', err);
    Alert.alert('Error', 'Failed to share PDF');
  }
};

export const shareReceiptWithHeader = async (
  headerRef: any,
  contentRef: any,
  options?: { fileName?: string },
) => {
  try {
    if (!headerRef?.current || !contentRef?.current)
      throw new Error('Invalid refs');

    // Capture header (top section) as image
    const headerUri = await captureRef(headerRef.current, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });

    const headerBase64 = await fileToBase64(headerUri);

    // Capture the main content as image
    const contentUri = await captureRef(contentRef.current, {
      format: 'png',
      quality: 1,
      result: 'tmpfile',
    });

    const contentBase64 = await fileToBase64(contentUri);

    // Combine both in HTML: header first, then main content
    const html = `
      <html>
        <head>
          <style>
            body { margin: 0; padding: 0; }
            img { width: 100%; height: auto; display: block; page-break-after: always; }
          </style>
        </head>
        <body>
          <img src="data:image/png;base64,${headerBase64}" />
          <img src="data:image/png;base64,${contentBase64}" />


        </body>
      </html>
    `;

    const fileName = options?.fileName ?? 'Receipt.pdf';
    const pdfUri = `${FileSystem.cacheDirectory}${fileName}`;

    // Generate PDF
    const pdf = await Print.printToFileAsync({ html, width: 612, height: 900 });
    await FileSystem.copyAsync({ from: pdf.uri, to: pdfUri });

    // Share PDF
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Error', 'Sharing not available');
      return;
    }

    await Sharing.shareAsync(pdfUri, {
      mimeType: 'application/pdf',
      UTI: '.pdf',
    });
  } catch (err) {
    console.error('shareReceiptWithHeader error:', err);
    Alert.alert('Error', 'Failed to share PDF');
  }
};

// Helper to convert file URI to Base64
const fileToBase64 = async (uri: string) => {
  const response = await fetch(uri);
  const blob = await response.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};
