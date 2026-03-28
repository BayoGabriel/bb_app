import { use_profile_business_upgrade_mutation } from '@/api/services/dashboard_services/profile_services/profileBusinessUpgadeServices';
import { app_screen_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { business_upgrade_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';

const profile_business_upgrade_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  const { successModalRef } = use_Success_Context_Handler();

  const { companyID } = app_screen_context_data();

  // Mutation for API call
  const mutation = use_profile_business_upgrade_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    setLoaderMessage,
    companyID
  );

  // Form submission handler
  const onValidateUpgradeUser = async (data: business_upgrade_props) => {
    mutation.mutate(data);
  };

  const handleUpgradeBusiness = async () => {
    successModalRef.current?.close();

    await setLoaderMessage('Upgrading User...');

    loaderRef.current?.expand();
    onValidateUpgradeUser({ verificationStatus: 'processing' });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handleUpgradeBusiness,
      mutation,
    }),
    [mutation.isPending, status.description, status.title, loaderMessage]
  );
};

export default profile_business_upgrade_model;
