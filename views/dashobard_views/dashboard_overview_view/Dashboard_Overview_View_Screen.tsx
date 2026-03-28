import pending_payment_model from '@/api/models/dashboard_model/collect_payment_model/pending_payment_model';
import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import get_profile_verification_progress_normal_model from '@/api/models/dashboard_model/profile_model/profile_verification_progress_normal_model';
import transactions_overview_model from '@/api/models/dashboard_model/transactions_model/transaction_overview_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { calculate_verification_percentage } from '@/utils/calculate_verification_percentage';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Complete_Kyc_Component from './dashboard_overview_view_components/Complete_Kyc_Component';
import Create_Business_Card from './dashboard_overview_view_components/Create_Business_Card';
import Overview_Account_Details from './dashboard_overview_view_components/Overview_Account_Details';
import Overview_List from './dashboard_overview_view_components/Overview_List';
import OverView_Recent_Activities from './dashboard_overview_view_components/OverView_Recent_Activities';
import Overview_Transaction_Card from './dashboard_overview_view_components/Overview_Transaction_Card';
import Overview_Transact_Collection from './dashboard_overview_view_components/OverviewTransacteCollection';
import Pending_Payment_Count from './dashboard_overview_view_components/Pending_Payment_Count';

const Dashboard_Overview_View_Screen = () => {
  const { verification, verification_loading } =
    get_profile_verification_progress_normal_model();

  const { handleOpenManageBusinessModalRef, account, companies, userData } =
    dashboard_overview_model();

  const { transactions, transaction_loading } = transactions_overview_model();

  const { pending_payment_data } = pending_payment_model();

  return (
    <Fragment>
      <Overview_Account_Details
        setModalCurrency={() => {}}
        handlePress={() => handleOpenManageBusinessModalRef()}
        account={account}
      />

      {verification_loading ? (
        <List_Skeleton_Loader count={1} height={90} />
      ) : (
        <>
          {!userData?.isVerified &&
            calculate_verification_percentage(verification) < 100 && (
              <Complete_Kyc_Component
                progress={calculate_verification_percentage(verification)}
                onPress={() =>
                  router.push('/dashboard/profile/profile_verification')
                }
              />
            )}
        </>
      )}

      {companies?.length <= 0 && (
        <Create_Business_Card
          title="Add a Business"
          description="Set up your business account to start receiving payments."
          route={'/dashboard/profile/profile_verification'}
        />
      )}

      {pending_payment_data?.length > 0 && (
        <Pending_Payment_Count
          count={
            pending_payment_data?.length > 0 ? pending_payment_data?.length : 0
          }
        />
      )}

      <Overview_Transaction_Card />

      <Overview_Transact_Collection />

      <Overview_List />

      <View style={{ gap: 16 }}>
        <App_Text
          title="Recent Transactions"
          style={{ color: COLORS.greyBlue, fontSize: SIZES.medium }}
        />

        <OverView_Recent_Activities
          data={transactions}
          loading={transaction_loading}
        />
      </View>
    </Fragment>
  );
};

export default Dashboard_Overview_View_Screen;
