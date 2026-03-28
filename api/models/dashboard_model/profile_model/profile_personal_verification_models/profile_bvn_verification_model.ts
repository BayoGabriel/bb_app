import { use_profile_bvn_verification_mutation } from '@/api/services/dashboard_services/profile_services/profile_personal_verification_services/profile_bvn_verification_services';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { profile_bvn_verification_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Keyboard } from 'react-native';

const profile_bvn_verification_model = () => {
  const { successModalRef } = use_Success_Context_Handler();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<profile_bvn_verification_type>();

  // Mutation for API call
  const mutation = use_profile_bvn_verification_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
  );

  // Form submission handler
  const onValidateBvnVerification = async (
    data: profile_bvn_verification_type,
  ) => {
    Keyboard.dismiss();

    setTimeout(() => {
      loaderRef.current?.expand();

      const { bvn, firstName, lastName } = data;

      mutation.mutate({
        bvn: bvn?.trim(),
        firstName: firstName?.trim(),
        lastName: lastName?.trim(),
      });
    }, 300);
  };
  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(onValidateBvnVerification, (errors) => {
    console.error('Validation errors:', errors);
  });

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handleSubmit,
      formState,
      control,
      handleFormSubmit,
      successModalRef,
    }),
    [formState.isValid, mutation.isPending, status.description],
  );
};

export default profile_bvn_verification_model;
