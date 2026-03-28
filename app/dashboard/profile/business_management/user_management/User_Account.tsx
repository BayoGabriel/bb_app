import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { User_Management_Provider } from '@/contexts/dashboard_context/user_management_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import User_Account_First_View from '@/views/dashobard_views/business_management_views/user_management/user_account/User_Account_First_View';
import User_Account_Modal from '@/views/dashobard_views/business_management_views/user_management/user_account/User_Account_Modal';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const User_Account = () => {
  const { company_users } = useLocalSearchParams();

  const params = JSON.parse(company_users as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Operational_Layout_Config>
              <Business_Management_Provider>
                <User_Management_Provider>
                  <User_Account_Modal>
                    <User_Account_First_View />
                  </User_Account_Modal>
                </User_Management_Provider>
              </Business_Management_Provider>
            </Operational_Layout_Config>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default User_Account;
