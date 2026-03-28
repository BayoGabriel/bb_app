import { use_company_data_query } from '@/api/services/general_services/get_company_data_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Business_Management_Modal_Handler } from '@/contexts/dashboard_context/business_management_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const business_management_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const {
    search_query,
    set_search_query,
    search_users,
    set_search_users,
    select_company,
    set_select_company,
  } = use_Business_Management_Modal_Handler();

  const { companies } = app_screen_context_data();

  const { data, isLoading, refetch } = use_company_data_query(
    select_company?.companyID,
    setStatus,
    loaderRef,
    errorModalRef,
  );

  const handle_push_company = (data: any) => {
    loaderRef.current?.expand();

    set_select_company(data);

    setTimeout(() => {
      refetch();
    }, 100);
  };

  const handle_search_users = (text: string) => {
    set_search_query(text);

    if (text) {
      const filtered_data = companies?.filter((item: any) =>
        item?.companyName?.toString()?.includes(text),
      );

      set_search_users(filtered_data);

      return;
    }

    set_search_users([]);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      companies,
      companyData: data?.companyData,
      account: data?.account,
      isLoading,
      search_users,
      search_query,
      handle_search_users,
      handle_push_company,
      select_company,
    }),
    [
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      companies,
      data,
      isLoading,
      search_users,
      search_query,
      select_company,
    ],
  );
};

export default business_management_model;
