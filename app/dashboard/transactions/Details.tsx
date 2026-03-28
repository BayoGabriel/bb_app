import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Transactions_His_Context_Provider } from '@/contexts/dashboard_context/transaction_his_context';
import { Transactions_History_Details_Provider } from '@/contexts/dashboard_context/transaction_histor_details_context';
import { Transactions_Provider } from '@/contexts/dashboard_context/transactions_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Transaction_Details_Modal from '@/views/dashobard_views/transactions_history/transaction_details/Transaction_Details_Modal';
import Transaction_Details_View from '@/views/dashobard_views/transactions_history/transaction_details/Transaction_Details_View';
import { useLocalSearchParams } from 'expo-router';
import { Fragment } from 'react';

const Transactions_Details = () => {
  const { transaction_details } = useLocalSearchParams();

  const params = JSON.parse(transaction_details as never);

  return (
    <Fragment>
      <Transactions_History_Details_Provider>
        <App_Screen_Extra_Context.Provider value={{ params }}>
          <Global_Modal_Provider>
            <User_Layout_Config>
              <Operational_Layout_Config>
                <Transactions_His_Context_Provider>
                  <Transactions_Provider>
                    <Transaction_Details_Modal>
                      <Transaction_Details_View />
                    </Transaction_Details_Modal>
                  </Transactions_Provider>
                </Transactions_His_Context_Provider>
              </Operational_Layout_Config>
            </User_Layout_Config>
          </Global_Modal_Provider>
        </App_Screen_Extra_Context.Provider>
      </Transactions_History_Details_Provider>
    </Fragment>
  );
};

export default Transactions_Details;
