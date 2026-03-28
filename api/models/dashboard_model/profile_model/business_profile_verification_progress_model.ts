import { use_company_verification_progress_query } from '@/api/services/dashboard_services/profile_services/profile_company_verification_proress_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_business_profile_verification_progress_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  const { numberOfCompanies, companyID } = app_screen_context_data();

  const { isLoading, data } = use_company_verification_progress_query(
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    companyID,
    numberOfCompanies
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      isLoading,
      data,
      loaderMessage,
      companyIsLoading: isLoading,
      companyData: data,
    }),
    [data, data, isLoading, isLoading, loaderRef, loaderMessage]
  );
};

export default get_business_profile_verification_progress_model;
