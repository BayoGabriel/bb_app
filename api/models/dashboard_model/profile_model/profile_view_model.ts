import CONSTANT from '@/constants/contants';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { logout_update_storage_and_navigate } from '@/helper_functions/auth_helper_function/logout_update_storage_and_navigate';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { router } from 'expo-router';
import { useMemo } from 'react';

const profile_view_model = () => {
  const { logoutRef, setLoaderMessage, loaderMessage } =
    use_Global_State_Modal_Handler();

  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE
  );

  const handleLocalStorage = () => {
    setLoaderMessage('loading');

    logout_update_storage_and_navigate(
      getItem,
      setItem,
      router,
      '/auth/sign_in',
      'login',
      setLoaderMessage,
      logoutRef
    );
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      logoutRef,
      handleLocalStorage,
      loaderMessage,
    }),
    [loaderMessage]
  );
};

export default profile_view_model;
