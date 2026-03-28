import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Bulk_Transfer_Provider } from '@/contexts/dashboard_context/bulk_transfer_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bulk_Transfer_View from '@/views/dashobard_views/send_money_view/bulk_transfer_view/Bulk_Transfer_First_View';
import Bulk_Transfer_View_Modal from '@/views/dashobard_views/send_money_view/bulk_transfer_view/Bulk_Transfer_Modal';
import React, { Fragment } from 'react';

const Bulk_Transfer = () => {
  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Pin_State_Provider>
                <Operational_Layout_Config>
                  <Bulk_Transfer_Provider>
                    <Bulk_Transfer_View_Modal>
                      <Bulk_Transfer_View />
                    </Bulk_Transfer_View_Modal>
                  </Bulk_Transfer_Provider>
                </Operational_Layout_Config>
              </Pin_State_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Bulk_Transfer;
