import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Dashboard_Bills_State_Provider } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { Send_Amount_Provider } from '@/contexts/dashboard_context/send_amount_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Send_Amount_Modal from '@/views/dashobard_views/send_money_view/send_amount_view/Send_Amount_Modal';
import Send_Amount_View from '@/views/dashobard_views/send_money_view/send_amount_view/Send_Amount_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Send_Money = () => {
  let { transferParams } = useLocalSearchParams();

  const params = JSON.parse(transferParams as never);

  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ params, accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Operational_Layout_Config>
              <Success_Context_Provider>
                <Pin_State_Provider>
                  <Dashboard_Bills_State_Provider>
                    <Send_Amount_Provider>
                      <Send_Amount_Modal>
                        <Send_Amount_View />
                      </Send_Amount_Modal>
                    </Send_Amount_Provider>
                  </Dashboard_Bills_State_Provider>
                </Pin_State_Provider>
              </Success_Context_Provider>
            </Operational_Layout_Config>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Send_Money;
