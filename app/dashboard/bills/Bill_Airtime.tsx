import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Dashboard_Bills_State_Provider } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { Contact_List_Provider } from '@/contexts/general_context/contact_list_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bill_Airtime_View_First_Modal from '@/views/dashobard_views/bill_view/bill_airtime_view/Bill_Airtime_View_First_Modal';
import Bill_Airtime_View_First_Screen from '@/views/dashobard_views/bill_view/bill_airtime_view/Bill_Airtime_View_First_Screen';
import React, { Fragment } from 'react';

const Bill_Airtime = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Contact_List_Provider>
            <Dashboard_Bills_State_Provider>
              <Bill_Airtime_View_First_Modal>
                <Bill_Airtime_View_First_Screen />
              </Bill_Airtime_View_First_Modal>
            </Dashboard_Bills_State_Provider>
          </Contact_List_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Bill_Airtime;
