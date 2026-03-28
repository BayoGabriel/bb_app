import cashback_model from '@/api/models/dashboard_model/profile_model/cashback_models/cashback_model';
import cashback_transactions_model from '@/api/models/dashboard_model/profile_model/cashback_models/cashback_transaction_history';
import { claim_cashback_model } from '@/api/models/dashboard_model/profile_model/cashback_models/claim_cashback_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Recent_Activities from '../dashboard_overview_view/dashboard_overview_view_components/Recent_Activities';
import Cashback_Data from './cashback_view_components/Cashback_Data';
import Cashback_Heading_Component from './cashback_view_components/Cashback_Heading_Component';
import Cashback_Segmented_Toggle from './cashback_view_components/Cashback_Segmented_Toggle';

const Cashback_View = () => {
  const {
    cashBackDataDisplay,
    cashback_balance,
    cashbackData,
    structured_data,
    setCashBackDataDisplay,
    transaction_loading,
    loadmore,
    refresh,
    isLoading,
    Load_more_transactions,
    referesh_pull_transactionH_history,
  } = cashback_model();

  const { handle_summited_claim } = claim_cashback_model();

  const { transactions, loaderDataState } = cashback_transactions_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Cashback"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainLowerContainer}>
            <Cashback_Heading_Component
              balance={cashback_balance}
              handle_claim={
                Number(cashback_balance) > 5 ? handle_summited_claim : () => {}
              }
            />

            <Cashback_Segmented_Toggle
              options={['Overview', 'Transactions']}
              value={cashBackDataDisplay}
              onChange={setCashBackDataDisplay}
            />

            {cashBackDataDisplay === 'Overview' ? (
              <>
                {isLoading ? (
                  <List_Skeleton_Loader count={5} height={100} />
                ) : (
                  <Cashback_Data
                    data={structured_data}
                    balance={cashbackData?.lifeTimeEarnings}
                  />
                )}
              </>
            ) : (
              <>
                {loaderDataState ? (
                  <List_Skeleton_Loader count={5} height={100} />
                ) : (
                  <Recent_Activities
                    data={transactions}
                    loading={transaction_loading}
                    // refList={refList}
                    loadmore={loadmore}
                    refresh={refresh}
                    referesh_pull_transactionH_history={
                      referesh_pull_transactionH_history
                    }
                    Load_more_transactions={Load_more_transactions}
                  />
                )}
              </>
            )}
          </View>
        }
      />
    </Fragment>
  );
};

export default Cashback_View;
