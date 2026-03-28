import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { Profile_Document_State_Provider } from '@/contexts/dashboard_context/profile_document_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Business_Detail_First_View from '@/views/dashobard_views/business_management_views/business_detail/Business_Detail_First_View';
import Business_Details_First_View_Modal from '@/views/dashobard_views/business_management_views/business_detail/Business_Details_First_View_Modal';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Business_Management = () => {
  const { company_data } = useLocalSearchParams();

  const params = JSON.parse(company_data as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Success_Context_Provider>
              <Profile_Document_State_Provider>
                <Business_Management_Provider>
                  <Business_Details_First_View_Modal>
                    <Business_Detail_First_View />
                  </Business_Details_First_View_Modal>
                </Business_Management_Provider>
              </Profile_Document_State_Provider>
            </Success_Context_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Business_Management;
