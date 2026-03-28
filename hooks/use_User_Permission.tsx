import CONSTANT from '@/constants/contants';
import { useEffect, useState } from 'react';
import { Use_Local_Storage } from './Use_Local_Storage';

const use_User_Permission = () => {
  const { getItem } = Use_Local_Storage(CONSTANT.BOLD_APP_LOCAL_STORAGE);
  const [status, setStatus] = useState<any>({
    storage: {},
  });

  useEffect(() => {
    handleLocalStorage();
  }, []);

  const handleLocalStorage = async () => {
    setStatus({ storage: {} });
    const storage = await getItem();
    if (storage) {
      setStatus({ storage: storage });
    } else {
      setStatus({ storage: {} });
    }
  };

  return {
    storage: status.storage,
    accountNumber: status?.storage?.accountNumber,
    token: status?.storage?.token,
    deviceID: status?.storage?.deviceID,
    biometric: status?.storage?.biometric,
  };
};
export default use_User_Permission;
