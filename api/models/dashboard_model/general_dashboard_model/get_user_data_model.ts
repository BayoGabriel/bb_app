import { use_user_and_company_data_function_query } from '@/api/services/general_services/get_user_and_company_services';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const get_user_data_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const { isLoading, data, refetch }: any =
    use_user_and_company_data_function_query(
      setStatus,
      loaderRef,
      errorModalRef,
      true,
    );

  // useFocusEffect(
  //   useCallback(() => {
  //     refetch();
  //   }, [refetch]),
  // );

  // Return all necessary values for the hook
  return useMemo(() => {
    return {
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      isLoading,
      user_data_refetch: refetch,
      userData: data?.userData,
      companies: data?.companies,
      verificationData: data?.verificationData,
      numberOfCompanies: data?.numberOfCompanies,
      company: data?.companyData,
      account: data?.account,
      companyID: data?.companyID,
      defaultCompany: data?.defaultCompany,
    };
  }, [data, isLoading, status?.description]);
};

export default get_user_data_model;
