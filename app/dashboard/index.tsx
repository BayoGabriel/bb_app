import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import { App_Screen_Context } from '@/contexts/context';
import { Pin_State_Provider } from '@/contexts/general_context/use_Pin_State_Context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Dashboard_First_View_Modal from '@/views/dashobard_views/dashboard_first_view/Dashboard_First_View_Modal';
import Dashboard_First_View_Screen from '@/views/dashobard_views/dashboard_first_view/Dashboard_First_View_Screen';
import { Fragment } from 'react';

export default function InAppAuthScreenScreen() {
  const { accountNumber, deviceID, biometric, firstName, lastName } =
    user_storage_model();

  return (
    <Fragment>
      <App_Screen_Context.Provider
        value={{ accountNumber, deviceID, biometric, firstName, lastName }}
      >
        <Global_Modal_Provider>
          <Pin_State_Provider>
            <Dashboard_First_View_Modal>
              <Dashboard_First_View_Screen />
            </Dashboard_First_View_Modal>
          </Pin_State_Provider>
        </Global_Modal_Provider>
      </App_Screen_Context.Provider>
    </Fragment>
  );
}
