import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Scan_To_Pay_Provider } from '@/contexts/dashboard_context/scan_to_pay_context';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Scan_To_Pay_Main_View_Screen from '@/views/dashobard_views/payment_collection/scan_to_pay_view/Scan_To_Pay_Main_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Scan_To_Pay = () => {
  let { payment_data } = useLocalSearchParams();

  const params = JSON.parse(payment_data as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Set_Payment_Provider>
              <Scan_To_Pay_Provider>
                <Scan_To_Pay_Main_View_Screen />
              </Scan_To_Pay_Provider>
            </Set_Payment_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Scan_To_Pay;
