import get_operational_data_model from '@/api/models/dashboard_model/general_dashboard_model/get_operational_data_modal';
import { App_Operational_Screen_Context } from '@/contexts/context';
import { children_node } from '@/types/general_types/general_type';
import React from 'react';

const Operational_Layout_Config = ({ children }: children_node) => {
  const { operation_loading, operation_data } = get_operational_data_model();

  return (
    <App_Operational_Screen_Context.Provider
      value={{
        operation_loading,
        operation_data,
      }}
    >
      {children}
    </App_Operational_Screen_Context.Provider>
  );
};

export default Operational_Layout_Config;
