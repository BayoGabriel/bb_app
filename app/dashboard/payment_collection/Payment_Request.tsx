import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { Scan_To_Pay_Provider } from '@/contexts/dashboard_context/scan_to_pay_context';
import { Send_To_Bold_Provider } from '@/contexts/dashboard_context/send_to_bold_context';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Payment_Request_Modal from '@/views/dashobard_views/payment_collection/payment_request_view/Payment_Request_Modal';
import Payment_Request_View from '@/views/dashobard_views/payment_collection/payment_request_view/Payment_Request_View';
import { Fragment } from 'react';

const Payment_Request = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Send_To_Bold_Provider>
              <Set_Payment_Provider>
                <Scan_To_Pay_Provider>
                  <Payment_Request_Modal>
                    <Payment_Request_View />
                  </Payment_Request_Modal>
                </Scan_To_Pay_Provider>
              </Set_Payment_Provider>
            </Send_To_Bold_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Payment_Request;
