import { handle_status_user_management_services } from '@/api/services/dashboard_services/business_management_services/handle_status_user_management_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_User_Management_Modal_Handler } from '@/contexts/dashboard_context/user_management_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { update_user_form_type } from '@/types/auth_types/general_auth_type';
import { router } from 'expo-router';
import { useMemo } from 'react';

const user_access_level_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, select_company_user } = params;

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
  } = use_User_Management_Modal_Handler();

  const handle_callback = () => {
    router.back();
    setTimeout(() => {
      loaderRef.current?.close();
    }, 50);
  };

  const mutation = handle_status_user_management_services(
    setStatus,
    loaderRef,
    errorModalRef,
    companyData?._id,
    handle_callback
  );

  const handle_update_access = (data: update_user_form_type) => {
    mutation.mutate(data);
  };

  const handle_summit_access_level = () => {
    blockUserRef.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      const payload = {
        companyID: companyData?._id,
        status:
          select_company_user?.status?.toLowerCase() === 'pending'
            ? 'Active'
            : select_company_user?.status?.toLowerCase() === 'active'
            ? 'Blocked'
            : 'Active',
        userID: select_company_user?.userID,
      };

      handle_update_access(payload);
    }, 50);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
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

      select_company_user,
      companyData,
      handle_summit_access_level,
    }),
    [status, selected, setSelected, select_company_user]
  );
};

export default user_access_level_model;
