import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Dashboard_Bills_Amount_Provider } from '@/contexts/dashboard_context/dashboard_bills_amount_context';
import { Dashboard_Bills_State_Provider } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Contact_List_Provider } from '@/contexts/general_context/contact_list_context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bill_Data_View_First_Screen from '@/views/dashobard_views/bill_view/bill_data_view/Bill_Data_View_First_Screen';
import Bill_Data_View_First_Screen_Modal from '@/views/dashobard_views/bill_view/bill_data_view/Bill_Data_View_First_Screen_Modal';
import React, { Fragment } from 'react';

const Bill_Data = () => {
  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Operational_Layout_Config>
              <Contact_List_Provider>
                <Success_Context_Provider>
                  <Pin_State_Provider>
                    <Dashboard_Bills_State_Provider>
                      <Dashboard_Bills_Amount_Provider>
                        <Bill_Data_View_First_Screen_Modal>
                          <Bill_Data_View_First_Screen />
                        </Bill_Data_View_First_Screen_Modal>
                      </Dashboard_Bills_Amount_Provider>
                    </Dashboard_Bills_State_Provider>
                  </Pin_State_Provider>
                </Success_Context_Provider>
              </Contact_List_Provider>
            </Operational_Layout_Config>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Bill_Data;
