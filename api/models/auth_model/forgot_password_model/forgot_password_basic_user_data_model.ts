import { use_Forgot_Password_DataQuery } from '@/api/services/auth_services/forgot_password_auth_service/forgot_passowrd_user_details_service';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const forgot_password_basic_user_data_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Form handlers
  const { control, handleSubmit, formState, getValues } =
    useFormContext<general_checker_type>();

  // Mutation for API call
  const { refetch, isLoading, data } = use_Forgot_Password_DataQuery(
    getValues(),
    setStatus,
    loaderRef,
    errorModalRef
  );

  // Form submission handler
  const on_validate_forgot_phone_input = async () => {
    loaderRef.current?.expand();

    setTimeout(() => {
      refetch();
    }, 600);
  };

  const handle_form_submit = handleSubmit(
    (data) => {
      on_validate_forgot_phone_input();
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      handle_form_submit,
      loaderRef,
      errorModalRef,
      formState,
      control,
      isLoading,
    }),
    [status.description, formState.isValid]
  );
};

export default forgot_password_basic_user_data_model;
