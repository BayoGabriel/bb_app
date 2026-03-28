import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Set_Payment_Modal from '@/views/dashobard_views/payment_collection/set_payment/Set_Payment_Modal';
import Set_Payment_View from '@/views/dashobard_views/payment_collection/set_payment/Set_Payment_View';
import { Fragment } from 'react';

const Payment_Collection = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Set_Payment_Provider>
              <Set_Payment_Modal>
                <Set_Payment_View />
              </Set_Payment_Modal>
            </Set_Payment_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Payment_Collection;
