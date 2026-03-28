import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Dashboard_Bills_Amount_Provider } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { Dashboard_Bills_State_Provider } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bill_Tv_Series_View_Modal from '@/views/dashobard_views/bill_view/bill_tv_screens/bill_tv_series_view/Bill_Tv_Series_View_Modal';
import Bill_Tv_Series_View_Screen from '@/views/dashobard_views/bill_view/bill_tv_screens/bill_tv_series_view/Bill_Tv_Series_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Tv_Series = () => {
  const { accountNumber, deviceID, biometric } = user_storage_model();

  let { tv } = useLocalSearchParams();

  const params = JSON.parse(tv as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ accountNumber, deviceID, biometric, params }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Pin_State_Provider>
                <Dashboard_Bills_State_Provider>
                  <Dashboard_Bills_Amount_Provider>
                    <Bill_Tv_Series_View_Modal>
                      <Bill_Tv_Series_View_Screen />
                    </Bill_Tv_Series_View_Modal>
                  </Dashboard_Bills_Amount_Provider>
                </Dashboard_Bills_State_Provider>
              </Pin_State_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Tv_Series;
