import { use_profile_verification_progress_query } from '@/api/services/dashboard_services/profile_services/profile_verification_progress_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useEffect, useMemo } from 'react';

const get_profile_verification_progress_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  const { webViewRef } = use_Success_Context_Handler();

  const { numberOfCompanies, companyID, userData } = app_screen_context_data();

  // Query for API call
  const { isLoading, data }: any = use_profile_verification_progress_query(
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    numberOfCompanies
  );

  // ✅ Show loader when fetching starts
  useEffect(() => {
    if (isLoading) {
      setTimeout(async () => {
        await setLoaderMessage('getting Verifications...');
        loaderRef.current?.expand();
      }, 100);
    }
  }, [isLoading]);

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      isLoading,
      data,
      webViewRef,
      loaderMessage,
      userData,
    }),
    [data, isLoading, loaderRef, loaderMessage]
  );
};

export default get_profile_verification_progress_model;
