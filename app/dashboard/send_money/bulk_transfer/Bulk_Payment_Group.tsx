import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { Bulk_Transfer_Provider } from '@/contexts/dashboard_context/bulk_transfer_context';
import { Send_To_Bold_Provider } from '@/contexts/dashboard_context/send_to_bold_context';
import { Contact_List_Provider } from '@/contexts/general_context/contact_list_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bulk_Payment_Group_Modal from '@/views/dashobard_views/send_money_view/bulk_transfer_view/bulk_payment_group_view.tsx/Bulk_Payment_Group_Modal';
import Bulk_Payment_Group_View from '@/views/dashobard_views/send_money_view/bulk_transfer_view/bulk_payment_group_view.tsx/Bulk_Payment_Group_View';
import React, { Fragment } from 'react';

const Bulk_Transfer = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Contact_List_Provider>
              <Send_To_Bold_Provider>
                <Bulk_Transfer_Provider>
                  <Bulk_Payment_Group_Modal>
                    <Bulk_Payment_Group_View />
                  </Bulk_Payment_Group_Modal>
                </Bulk_Transfer_Provider>
              </Send_To_Bold_Provider>
            </Contact_List_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Bulk_Transfer;
