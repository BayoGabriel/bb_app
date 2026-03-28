import { handle_business_management_users_display_list_services } from '@/api/services/dashboard_services/business_management_services/handle_business_management_user_display_list_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_User_Management_Modal_Handler } from '@/contexts/dashboard_context/user_management_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const user_management_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, account } = params;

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

    search_query_user,
    set_search_query_user,
    search_company_user,
    set_search_company_user,
    select_company_user,
    set_select_company_user,
  } = use_User_Management_Modal_Handler();

  const { data } = handle_business_management_users_display_list_services(
    setStatus,
    loaderRef,
    errorModalRef,
    companyData?._id
  );

  const handle_search_users = (text: string) => {
    set_search_query_user(text);

    if (text) {
      const filtered_data = data?.filter((item: any) =>
        item?.email?.toString()?.includes(text)
      );

      set_search_company_user(filtered_data);

      return;
    }

    set_search_company_user([]);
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

      handle_search_users,
      select_company_user,
      set_select_company_user,
      search_query_user,
      search_company_user,
      users: data,
      companyData,
      account,
    }),
    [
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      selected,
      setSelected,
      select_company_user,
      search_query_user,
      search_company_user,
      data,
    ]
  );
};

export default user_management_model;
