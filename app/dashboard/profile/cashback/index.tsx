import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { Cashback_Provider } from '@/contexts/dashboard_context/cashback_context';
import { Transactions_His_Context_Provider } from '@/contexts/dashboard_context/transaction_his_context';
import { Transactions_Provider } from '@/contexts/dashboard_context/transactions_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Cashback_Modal from '@/views/dashobard_views/cashback_view/Cashback_Modal';
import Cashback_View from '@/views/dashobard_views/cashback_view/Cashback_View';
import { Fragment } from 'react';

const Cashback = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Transactions_His_Context_Provider>
              <Transactions_Provider>
                <Cashback_Provider>
                  <Cashback_Modal>
                    <Cashback_View />
                  </Cashback_Modal>
                </Cashback_Provider>
              </Transactions_Provider>
            </Transactions_His_Context_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Cashback;
