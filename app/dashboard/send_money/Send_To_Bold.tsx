import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { Send_To_Bold_Provider } from '@/contexts/dashboard_context/send_to_bold_context';
import { Contact_List_Provider } from '@/contexts/general_context/contact_list_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Send_To_Bold_First_View from '@/views/dashobard_views/send_money_view/send_to_bold_view/Send_To_Bold_First_View';
import Send_To_Bold_View_Modal from '@/views/dashobard_views/send_money_view/send_to_bold_view/Send_To_Bold_View_Modal';
import { Fragment } from 'react';

const Send_Money = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Contact_List_Provider>
              <Send_To_Bold_Provider>
                <Send_To_Bold_View_Modal>
                  <Send_To_Bold_First_View />
                </Send_To_Bold_View_Modal>
              </Send_To_Bold_Provider>
            </Contact_List_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Send_Money;
