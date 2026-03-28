import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Dashboard_Bills_Amount_Provider } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bills_Amount_Center_View_Modal from '@/views/dashobard_views/bill_view/bills_amount_center_view/Bills_Amount_Center_View_Modal';
import Bills_Amount_Center_View_Screen from '@/views/dashobard_views/bill_view/bills_amount_center_view/Bills_Amount_Center_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Bills_Amount_Center = () => {
  let { airtimeParams } = useLocalSearchParams();

  const params = JSON.parse(airtimeParams as never);

  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ params, accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Pin_State_Provider>
                <Dashboard_Bills_Amount_Provider>
                  <Bills_Amount_Center_View_Modal>
                    <Bills_Amount_Center_View_Screen />
                  </Bills_Amount_Center_View_Modal>
                </Dashboard_Bills_Amount_Provider>
              </Pin_State_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Bills_Amount_Center;
