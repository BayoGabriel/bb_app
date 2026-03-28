import get_user_data_model from '@/api/models/dashboard_model/general_dashboard_model/get_user_data_model';
import { App_Screen_Context } from '@/contexts/context';
import { children_node } from '@/types/general_types/general_type';
import React from 'react';

const User_Layout_Config = ({ children }: children_node) => {
  const {
    isLoading,
    userData,
    companies,
    verificationData,
    numberOfCompanies,
    company,
    account,
    defaultCompany,
    companyID,
    user_data_refetch,
  } = get_user_data_model();

  return (
    <App_Screen_Context.Provider
      value={{
        userData,
        isLoading,
        companies,
        verificationData,
        numberOfCompanies,
        company,
        account,
        companyID: companyID,
        default_company: defaultCompany,
        user_data_refetch,
      }}
    >
      {children}
    </App_Screen_Context.Provider>
  );
};

export default User_Layout_Config;
