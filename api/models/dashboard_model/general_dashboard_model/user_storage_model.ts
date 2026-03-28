import CONSTANT from '@/constants/contants';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { storage_data } from '@/types/general_types/general_type';
import { useEffect, useState } from 'react';

const user_storage_model = () => {
  const { getItem } = Use_Local_Storage(CONSTANT.BOLD_APP_LOCAL_STORAGE);

  const [status, setStatus] = useState<{ storage: storage_data }>({
    storage: {},
  });

  useEffect(() => {
    handleLocalStorage();
  }, []);

  const handleLocalStorage = async () => {
    setStatus({ storage: {} });
    const storage = (await getItem()) as storage_data | null;

    if (storage) {
      setStatus({ storage });
    } else {
      setStatus({ storage: {} });
    }
  };

  return {
    storage: status.storage,
    accountNumber: status.storage.accountNumber,
    token: status.storage.token,
    deviceID: status.storage.deviceID,
    biometric: status.storage.biometric,
    firstName: status.storage?.firstName,
    lastName: status.storage?.lastName,
  };
};

export default user_storage_model;
