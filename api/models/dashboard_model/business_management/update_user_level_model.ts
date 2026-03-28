import { handle_update_user_management_services } from '@/api/services/dashboard_services/business_management_services/handle_update_user_management_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_User_Management_Modal_Handler } from '@/contexts/dashboard_context/user_management_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { update_user_form_type } from '@/types/auth_types/general_auth_type';
import { useMemo } from 'react';

const update_user_level_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, account, select_company_user } = params;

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

  const mutation = handle_update_user_management_services(
    setStatus,
    loaderRef,
    errorModalRef,
    companyData?._id
  );

  const handle_update_access = (data: update_user_form_type) => {
    mutation.mutate(data);
  };

  const handle_summit_update = () => {
    changeRoleRef.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      const payload = {
        companyID: companyData?._id,
        accessLevel: selected,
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
      account,
      handle_summit_update,
    }),
    [status, selected, setSelected, select_company_user]
  );
};

export default update_user_level_model;
