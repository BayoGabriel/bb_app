import { add_business_management_users_services } from '@/api/services/dashboard_services/business_management_services/add_business_management_users_services';
import { check_business_management_exiting_user_services } from '@/api/services/dashboard_services/business_management_services/check_business_management_existing_user_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_User_Management_Modal_Handler } from '@/contexts/dashboard_context/user_management_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { manage_user_form_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Keyboard } from 'react-native';

const add_user_management_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, account } = params;

  const { control, handleSubmit, formState, getValues } =
    useFormContext<manage_user_form_type>();

  const {
    selected,
    setSelected,
    successModalRef,
    manageUserRef,
    handleOpenManageUserModal,
    handleOpenBlockUserModal,
    blockUserRef,
    changeRoleRef,
    handleCloseChangeRoleModal,
    handleOpenChangeRoleModal,

    selected_uploaded_data,
    set_selected_uploaded_data,
  } = use_User_Management_Modal_Handler();

  const mutation = add_business_management_users_services(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef
  );

  const handle_summit_user = () => {
    mutation.mutate({ ...selected_uploaded_data, companyID: companyData?._id });
  };

  const { refetch } = check_business_management_exiting_user_services(
    setStatus,
    loaderRef,
    errorModalRef,
    companyData?._id,
    selected_uploaded_data?.phoneNumber,
    handle_summit_user
  );

  const handle_form_submit = handleSubmit(
    (data: manage_user_form_type) => {
      Keyboard?.dismiss();

      loaderRef.current?.expand();

      set_selected_uploaded_data({
        ...data,
        phoneNumber: `234${data?.phoneNumber?.slice(1)}`,
        accessLevel: selected,
      });

      setTimeout(() => {
        refetch();
      }, 400);
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  //   const handle_submit = () => {
  //     setTimeout(() => {
  //       successModalRef.current?.expand();
  //     }, 1000);
  //   };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      selected,
      setSelected,
      control,
      formState,
      successModalRef,
      manageUserRef,
      handleOpenManageUserModal,
      handleOpenBlockUserModal,
      blockUserRef,
      changeRoleRef,
      handleCloseChangeRoleModal,
      handleOpenChangeRoleModal,

      companyData,
      account,
      handle_form_submit,
    }),
    [status, selected, setSelected, control, formState?.isValid]
  );
};

export default add_user_management_model;
