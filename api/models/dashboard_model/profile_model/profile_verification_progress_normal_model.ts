import { use_profile_verification_progress_normal_query } from '@/api/services/dashboard_services/profile_services/profile_verification_progress_normal_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_profile_verification_progress_normal_model = () => {
  const { status, setStatus, loaderRef, errorModalRef, loaderMessage } =
    use_Global_State_Modal_Handler();

  // Query for API call
  const { isLoading, data }: any =
    use_profile_verification_progress_normal_query(
      setStatus,
      loaderRef,
      errorModalRef
    );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      verification_loading: isLoading,
      verification: data?.verifications,
      loaderMessage,
    }),
    [data, isLoading, status]
  );
};

export default get_profile_verification_progress_normal_model;
