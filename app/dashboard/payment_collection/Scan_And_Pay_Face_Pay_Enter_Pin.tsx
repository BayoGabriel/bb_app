import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Auth_Set_Pin_Provider } from '@/contexts/auth_context/auth_sign_up_context/auth_set_pin_context';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Scan_To_Pay_Provider } from '@/contexts/dashboard_context/scan_to_pay_context';
import { Set_Payment_Provider } from '@/contexts/dashboard_context/set_payment';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Scan_And_Pay_Face_Pay_Pin_Modal from '@/views/dashobard_views/payment_collection/scan_and_pay_face_pay_pin_view/Scan_And_Pay_Face_Pay_Pin_Modal';
import Scan_And_Pay_Face_Pay_Pin_View from '@/views/dashobard_views/payment_collection/scan_and_pay_face_pay_pin_view/Scan_And_Pay_Face_Pay_Pin_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Scan_And_Pay_Face_Pay_Enter_Pin = () => {
  let { face_details } = useLocalSearchParams();

  const params = JSON.parse(face_details as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Auth_Set_Pin_Provider>
              <Scan_To_Pay_Provider>
                <Set_Payment_Provider>
                  <Scan_And_Pay_Face_Pay_Pin_Modal>
                    <Scan_And_Pay_Face_Pay_Pin_View />
                  </Scan_And_Pay_Face_Pay_Pin_Modal>
                </Set_Payment_Provider>
              </Scan_To_Pay_Provider>
            </Auth_Set_Pin_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Scan_And_Pay_Face_Pay_Enter_Pin;
