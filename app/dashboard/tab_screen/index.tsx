import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config';
import { OverView_Provider } from '@/contexts/dashboard_context/overview_context';
import { Transactions_His_Context_Provider } from '@/contexts/dashboard_context/transaction_his_context';
import { Transactions_Provider } from '@/contexts/dashboard_context/transactions_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Overview_Wrapper from '@/layouts/Overview_Wrapper';
import { overview_index_styles } from '@/styles/dashboard_styles/OverviewIndexStyles';
import Dashboard_Overview_View_Modal from '@/views/dashobard_views/dashboard_overview_view/Dashboard_Overview_View_Modal';
import Dashboard_Overview_View_Screen from '@/views/dashobard_views/dashboard_overview_view/Dashboard_Overview_View_Screen';
import { Fragment } from 'react';
import { View } from 'react-native';

export default function Dashboard_Screen() {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <OverView_Provider>
              <View style={overview_index_styles?.container}>
                <Dashboard_Overview_View_Modal>
                  <Transactions_Provider>
                    <Transactions_His_Context_Provider>
                      <Overview_Wrapper>
                        <Dashboard_Overview_View_Screen />
                      </Overview_Wrapper>
                    </Transactions_His_Context_Provider>
                  </Transactions_Provider>
                </Dashboard_Overview_View_Modal>
              </View>
            </OverView_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
}
