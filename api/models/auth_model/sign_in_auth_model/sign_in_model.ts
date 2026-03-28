import { use_sign_in_auth_mutation } from '@/api/services/auth_services/sign_in_auth_services/sign_in_auth_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  auth_type,
  general_checker_type,
} from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const sign_in_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<general_checker_type>();

  // Mutation for API call
  const mutation = use_sign_in_auth_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  // Form submission handler
  const on_validate_sign_in = (data: auth_type) => {
    loaderRef.current?.expand();

    const { phoneNumber, type } = data;

    mutation.mutate({
      phoneNumber,
      type,
    });
  };

  // Wrapper for form submission
  const handle_submit_form = handleSubmit(
    (data) => {
      const formattedPhone = data?.phoneNumber?.startsWith('0')
        ? data.phoneNumber.slice(1)
        : data.phoneNumber;

      on_validate_sign_in({
        phoneNumber: `234${formattedPhone}`,
        type: 'phone',
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    },
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      handle_submit_form,
      loaderRef,
      errorModalRef,
      formState,
      control,
      mutation,
    }),
    [status.description, formState.isValid],
  );
};

export default sign_in_model;
