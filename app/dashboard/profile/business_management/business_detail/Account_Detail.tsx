import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Business_Account_Detail_First_View from '@/views/dashobard_views/business_management_views/business_acount_details/Business_Account_Detail_First_View';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Account_Detail = () => {
  const { company_data } = useLocalSearchParams();

  const params = JSON.parse(company_data as never);

  console.log(params, 'params_____params');

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{
          params,
        }}
      >
        <Global_Modal_Provider>
          <Success_Context_Provider>
            <User_Layout_Config>
              <Operational_Layout_Config>
                <Business_Management_Provider>
                  <Business_Account_Detail_First_View />
                </Business_Management_Provider>
              </Operational_Layout_Config>
            </User_Layout_Config>
          </Success_Context_Provider>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Account_Detail;
