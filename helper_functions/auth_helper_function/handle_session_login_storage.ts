import { storage_data } from '@/types/general_types/general_type';

export const handle_session_login_storage = async (
  storageData: storage_data,
  setItem: (data: storage_data) => Promise<void>,
  getItem: () => Promise<storage_data | null>,
  handle_login_validation?: () => void
) => {
  const storedData = await getItem();

  const storage = {
    ...storedData,
    ...storageData,
    isLoggedIn: true,
    biometric: storedData?.biometric ?? false,
  };

  await setItem(storage);

  setTimeout(() => {
    handle_login_validation?.();
  }, 600);
};

export default handle_session_login_storage;
