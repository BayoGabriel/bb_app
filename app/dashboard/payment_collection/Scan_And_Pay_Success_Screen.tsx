import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Scan_And_Pay_Success_View from '@/views/dashobard_views/payment_collection/success_view/Scan_And_Pay_Success_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Scan_And_Pay_Success_Screen = () => {
  let { transferParams } = useLocalSearchParams();

  const params = JSON.parse(transferParams as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Set_Payment_Provider>
              <Scan_And_Pay_Success_View />
            </Set_Payment_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Scan_And_Pay_Success_Screen;
