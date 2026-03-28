import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Scan_To_Pay_Provider } from '@/contexts/dashboard_context/scan_to_pay_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bank_Transfer_Modal from '@/views/dashobard_views/payment_collection/bank_transfer_view/Bank_Transfer_Modal';
import Bank_Transfer_View from '@/views/dashobard_views/payment_collection/bank_transfer_view/Bank_Transfer_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Bank_Transfer = () => {
  let { company_details } = useLocalSearchParams();

  const params = JSON.parse(company_details as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Scan_To_Pay_Provider>
              <Bank_Transfer_Modal>
                <Bank_Transfer_View />
              </Bank_Transfer_Modal>
            </Scan_To_Pay_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Bank_Transfer;
