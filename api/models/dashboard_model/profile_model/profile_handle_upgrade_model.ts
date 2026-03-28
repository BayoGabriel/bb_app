import { use_profile_handle_upgrade_mutation } from '@/api/services/dashboard_services/profile_services/profile_handle_upgrade_mutation';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const profile_handle_upgrade_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  const { successModalRef } = use_Success_Context_Handler();

  // Mutation for API call
  const mutation = use_profile_handle_upgrade_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    setLoaderMessage
  );

  // Form submission handler
  const onValidateUpgradeUser = async (data: any) => {
    mutation.mutate(data);
  };

  const handleFormSubmit = async () => {
    successModalRef.current?.close();

    await setLoaderMessage('Upgrading User...');

    loaderRef.current?.expand();
    onValidateUpgradeUser({});
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handleFormSubmit,
      mutation,
    }),
    [
      mutation.isPending,
      status.description,
      status.title,
      loaderMessage,
      loaderRef.current,
    ]
  );
};

export default profile_handle_upgrade_model;
