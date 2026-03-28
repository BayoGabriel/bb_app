import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Analytics_Provider } from '@/contexts/dashboard_context/analytics_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Analytics_Modal from '@/views/dashobard_views/analytics_view/Analytics_Modal';
import Analytics_View from '@/views/dashobard_views/analytics_view/Analytics_View';
import { Fragment } from 'react';

const Pending_Payment = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Analytics_Provider>
            <Analytics_Modal>
              <Analytics_View />
            </Analytics_Modal>
          </Analytics_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Pending_Payment;
