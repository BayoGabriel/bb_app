import { use_manage_users_form_handler } from '@/api/form_handlers/dashboard_form_handlers/business_manage_user_form_handler';
import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { User_Management_Provider } from '@/contexts/dashboard_context/user_management_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Add_User_Modal from '@/views/dashobard_views/business_management_views/user_management/add_user_views/Add_User_Modal';
import Add_User_View from '@/views/dashobard_views/business_management_views/user_management/add_user_views/Add_User_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Add_User = () => {
  const { company_users } = useLocalSearchParams();

  const params = JSON.parse(company_users as never);

  const methods = use_manage_users_form_handler();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <App_Screen_Extra_Context.Provider value={{ params }}>
          <Global_Modal_Provider>
            <User_Layout_Config>
              <Business_Management_Provider>
                <User_Management_Provider>
                  <Add_User_Modal>
                    <Add_User_View />
                  </Add_User_Modal>
                </User_Management_Provider>
              </Business_Management_Provider>
            </User_Layout_Config>
          </Global_Modal_Provider>
        </App_Screen_Extra_Context.Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Add_User;
