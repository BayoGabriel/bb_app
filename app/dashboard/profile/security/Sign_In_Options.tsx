import user_storage_model from '@/api/models/dashboard_model/general_dashboard_model/user_storage_model';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Security_Provider } from '@/contexts/dashboard_context/security_context';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Sign_In_Options_First_View from '@/views/dashobard_views/security/sign_in_options/Sign_In_Options_First_View';
import { Fragment } from 'react';

const Sign_In_Options = () => {
  const { accountNumber, deviceID, biometric } = user_storage_model();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ accountNumber, deviceID, biometric }}
      >
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Security_Provider>
                <Sign_In_Options_First_View />
              </Security_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Sign_In_Options;
