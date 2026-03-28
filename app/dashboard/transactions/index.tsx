import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Transactions_His_Context_Provider } from '@/contexts/dashboard_context/transaction_his_context';
import { Transactions_Provider } from '@/contexts/dashboard_context/transactions_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Transactions_Modal from '@/views/dashobard_views/transactions_history/Transactions_Modal';
import Transactions_View from '@/views/dashobard_views/transactions_history/Transactions_View';
import { Fragment } from 'react';

const Transactions = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Transactions_Provider>
            <Transactions_His_Context_Provider>
              <Transactions_Modal>
                <Transactions_View />
              </Transactions_Modal>
            </Transactions_His_Context_Provider>
          </Transactions_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Transactions;
