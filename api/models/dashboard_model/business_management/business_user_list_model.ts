import { business_management_user_list_services } from '@/api/services/dashboard_services/business_management_services/business_management_users_list_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const business_user_list_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, account } = params;

  const { refetch } = business_management_user_list_services(
    setStatus,
    loaderRef,
    errorModalRef,
    companyData?._id,
    companyData,
    account
  );

  const handle_company_user = () => {
    loaderRef.current?.expand();

    refetch();
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_company_user,
    }),
    [status, companyData, account]
  );
};

export default business_user_list_model;
