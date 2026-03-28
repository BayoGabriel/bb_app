import { use_sign_up_screen_service_mutation } from '@/api/services/auth_services/sign_up_auth_services/sign_up_auth_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const sign_up_first_screen_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<general_checker_type>();

  // Mutation for API call
  const mutation = use_sign_up_screen_service_mutation(
    setStatus,
    setLoaderMessage,
    loaderRef,
    errorModalRef,
  );

  // Form submission handler
  const on_validate = (data: general_checker_type) => {
    loaderRef.current?.expand();

    const { phoneNumber } = data;

    setLoaderMessage('Authenticating...');

    mutation.mutate({ phoneNumber });
  };

  // Wrapper for form submission
  const handle_submit_form = handleSubmit(
    (data) => {
      const formattedPhone = data?.phoneNumber?.startsWith('0')
        ? data.phoneNumber.slice(1)
        : data.phoneNumber;

      on_validate({ phoneNumber: `234${formattedPhone}` });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    },
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      control,
      handle_submit_form,
      on_validate,
      mutation,
      formState,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      loaderMessage,
    }),
    [loaderMessage, status.description, formState.isValid],
  );
};

export default sign_up_first_screen_model;
