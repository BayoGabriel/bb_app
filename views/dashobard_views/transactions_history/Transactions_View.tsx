import pos_transactions_model from '@/api/models/dashboard_model/transactions_model/pos_transactions_model';
import transactions_model from '@/api/models/dashboard_model/transactions_model/transactions_model';
import { App_Tab } from '@/components/shared/App_Tab';
import { history_tab_array } from '@/constants/data/dashboard_data/overview_data';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { transaction_view_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_view_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Recent_Activities from '../dashboard_overview_view/dashboard_overview_view_components/Recent_Activities';
import Filter_Card from './transaction_history_components/Filter_Card';
import Pos_Recent_Activities from './transaction_history_components/Pos_Recent_Activities';

const Transactions_View = () => {
  const {
    transactions,
    categories_ref,
    status_ref,
    selected_category,
    transaction_loading,
    selected_status,
    refList,
    loadmore,
    refresh,
    Load_more_transactions,
    referesh_pull_transactionH_history,

    history_indicator,
    handle_indicator_history,
  } = transactions_model();

  const {
    pos_transactions_list,
    selected_pos_status,
    selected_pos_method,

    pos_transaction_loading,

    referesh_pull_pos_transactionH_history,
    pos_load_more_transactions,

    pos_status_ref,
    pos_payment_method_ref,

    pos_load_more,

    default_company,
  } = pos_transactions_model();

  return (
    <Fragment>
      <Body_Container
        scroll={false}
        navTitle="Transaction History"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={transaction_view_styles.container}
        children={
          <View style={{ gap: 12 }}>
            <App_Tab
              tab_array={history_tab_array}
              selection={history_indicator}
              setSelection={(text: any) => handle_indicator_history(text)}
            />

            {history_indicator === 'transaction' ? (
              <View style={transaction_view_styles.filtersRow}>
                <Filter_Card
                  title={selected_category?.title || 'All Category'}
                  onPress={() => categories_ref.current?.expand()}
                />

                <Filter_Card
                  title={selected_status?.title || 'All Status'}
                  onPress={() => status_ref.current?.expand()}
                />
              </View>
            ) : (
              <View style={transaction_view_styles.filtersRow}>
                <Filter_Card
                  title={selected_pos_status?.title || 'All Status'}
                  onPress={() => pos_status_ref.current?.expand()}
                />

                <Filter_Card
                  title={selected_pos_method?.title || 'All Payment Method'}
                  onPress={() => pos_payment_method_ref.current?.expand()}
                />
              </View>
            )}

            {/* <View
              style={[
                transaction_view_styles.filtersRow,
                { paddingHorizontal: SIZES.medium },
              ]}
            >
              <View>
                <Filter_Card title={'1 Week'} onPress={() => {}} />
              </View>
            </View> */}

            {history_indicator === 'transaction' ? (
              <Recent_Activities
                data={transactions}
                loading={transaction_loading}
                refList={refList}
                loadmore={loadmore}
                refresh={refresh}
                referesh_pull_transactionH_history={
                  referesh_pull_transactionH_history
                }
                Load_more_transactions={Load_more_transactions}
              />
            ) : (
              <Pos_Recent_Activities
                data={pos_transactions_list}
                loading={pos_transaction_loading}
                refList={refList}
                loadmore={pos_load_more}
                refresh={refresh}
                referesh_pull_transactionH_history={
                  referesh_pull_pos_transactionH_history
                }
                Load_more_transactions={pos_load_more_transactions}
                default_company={default_company}
              />
            )}
          </View>
        }
      />
    </Fragment>
  );
};

export default Transactions_View;
