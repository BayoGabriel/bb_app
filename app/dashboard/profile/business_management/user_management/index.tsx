import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { User_Management_Provider } from '@/contexts/dashboard_context/user_management_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import User_Management_Modal from '@/views/dashobard_views/business_management_views/user_management/User_Management_Modal';
import User_Management_View from '@/views/dashobard_views/business_management_views/user_management/User_Management_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const User_Management = () => {
  const { company_users } = useLocalSearchParams();

  const params = JSON.parse(company_users as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Business_Management_Provider>
              <User_Management_Provider>
                <User_Management_Modal>
                  <User_Management_View />
                </User_Management_Modal>
              </User_Management_Provider>
            </Business_Management_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default User_Management;
