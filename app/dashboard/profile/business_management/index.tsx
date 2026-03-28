import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Business_Management_Provider } from '@/contexts/dashboard_context/business_management_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Business_Management_First_View from '@/views/dashobard_views/business_management_views/business_management_first_view/Business_Management_First_View';
import Business_Management_First_View_Modal from '@/views/dashobard_views/business_management_views/business_management_first_view/Business_Management_First_View_Modal';
import { Fragment } from 'react';

const Business_Management = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Business_Management_Provider>
            <Business_Management_First_View_Modal>
              <Business_Management_First_View />
            </Business_Management_First_View_Modal>
          </Business_Management_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Business_Management;
