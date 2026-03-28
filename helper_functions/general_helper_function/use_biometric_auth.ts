// hooks/useBiometricAuth.ts
import * as LocalAuthentication from 'expo-local-authentication';
import { Alert } from 'react-native';

export const use_biometric_auth = () => {
  const authenticate = async (
    onSuccess: () => void,
    options?: {
      promptMessage?: string;
      fallbackLabel?: string;
      cancelLabel?: string;
      disableDeviceFallback?: boolean;
    }
  ): Promise<void> => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert('Biometric hardware not available on this device.');
        return;
      }

      const supportedBiometrics =
        await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (!supportedBiometrics || supportedBiometrics.length === 0) {
        Alert.alert('No supported biometric authentication available.');
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: options?.promptMessage || 'Login with Biometrics',
        fallbackLabel: options?.fallbackLabel || 'Use Password',
        cancelLabel: options?.cancelLabel || 'Cancel',
        disableDeviceFallback: options?.disableDeviceFallback ?? true,
      });

      if (result.success) {
        onSuccess();
      } else {
        Alert.alert('Authentication failed or was canceled.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong with authentication.');
      console.error('Biometric auth error:', error);
    }
  };

  return { authenticate };
};
