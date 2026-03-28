import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Dashboard_Beneficiary_View_Modal from '@/views/dashobard_views/dashboard_beneficiary_view/Dashboard_Beneficiary_View_Modal';
import Dashboard_Beneficiary_View_Screen from '@/views/dashobard_views/dashboard_beneficiary_view/Dashboard_Beneficiary_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Beneficiary = () => {
  let { path } = useLocalSearchParams();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ path }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Dashboard_Beneficiary_View_Modal>
              <Dashboard_Beneficiary_View_Screen />
            </Dashboard_Beneficiary_View_Modal>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Beneficiary;
