import { in_app_use_Forgot_Password_DataQuery } from '@/api/services/auth_services/in_app_forgot_password_auth_services/in_app_forgot_passowrd_user_details_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const in_app_forgot_password_basic_user_data_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { userData } = app_screen_context_data();

  // Mutation for API call
  const { refetch, isLoading, data } = in_app_use_Forgot_Password_DataQuery(
    { phoneNumber: userData?.phoneNumber },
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

  const handle_form_submit = () => {
    on_validate_forgot_phone_input();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      handle_form_submit,
      loaderRef,
      errorModalRef,
      isLoading,
    }),
    [status.description]
  );
};

export default in_app_forgot_password_basic_user_data_model;
