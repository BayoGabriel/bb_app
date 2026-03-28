import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Face_Pay_Provider } from '@/contexts/dashboard_context/face_pay_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Face_Pay_View_Modal from '@/views/dashobard_views/payment_collection/face_pay_view/Face_Pay_Modal';
import Face_Pay_View from '@/views/dashobard_views/payment_collection/face_pay_view/Face_Pay_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Face_Pay = () => {
  let { face_details } = useLocalSearchParams();

  const params = JSON.parse(face_details as never);

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider value={{ params }}>
        <Global_Modal_Provider>
          <User_Layout_Config>
            <Face_Pay_Provider>
              <Face_Pay_View_Modal>
                <Face_Pay_View />
              </Face_Pay_View_Modal>
            </Face_Pay_Provider>
          </User_Layout_Config>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Face_Pay;
