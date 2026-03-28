import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Pending_Payment_View from '@/views/dashobard_views/payment_collection/pending_payment_view/Pending_Payment_View';
import { Fragment } from 'react';

const Pending_Payment = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Set_Payment_Provider>
            <Pending_Payment_View />
          </Set_Payment_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Pending_Payment;
