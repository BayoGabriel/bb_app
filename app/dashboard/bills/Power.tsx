import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Dashboard_Bills_State_Provider } from '@/contexts/dashboard_context/dashboard_bills_state_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bill_Power_View_Modal from '@/views/dashobard_views/bill_view/bill_power_view/Bill_Power_View_Modal';
import Bill_Power_View_Screen from '@/views/dashobard_views/bill_view/bill_power_view/Bill_Power_View_Screen';
import React, { Fragment } from 'react';

const Power = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Dashboard_Bills_State_Provider>
            <Bill_Power_View_Modal>
              <Bill_Power_View_Screen />
            </Bill_Power_View_Modal>
          </Dashboard_Bills_State_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Power;
