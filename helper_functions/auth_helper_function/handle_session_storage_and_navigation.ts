import {
  modalRefSheet,
  storage_data,
} from '@/types/general_types/general_type';
import { router } from 'expo-router';

export const handle_session_storage_and_navigation = async (
  loaderRef: modalRefSheet | null,
  storageData: storage_data,
  setItem: (data: storage_data) => Promise<void>,
  getItem: () => Promise<storage_data | null>,
  navigateTo: any,
  indicator: string,
  in_app: boolean = false
) => {
  const storedData = await getItem();

  // Merge provided storageData with existing biometric data
  const storage = {
    ...storedData,
    ...storageData,
    isLoggedIn: true,
    biometric: indicator === 'signup' ? false : storedData?.biometric ?? false, // Default to false if not set
  };

  await setItem(storage);

  if (in_app) return;

  // Navigate after storage is updated
  router.push(navigateTo);

  // Close loader if provided
  loaderRef?.current?.close();
};

export default handle_session_storage_and_navigation;
