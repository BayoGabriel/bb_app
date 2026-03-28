import { bulk_payment_initial_page_model } from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_initial_page_model';
import App_Text_Input_Field from '@/components/ui/App_Text_Input_Field';
import App_Button from '@/components/ui/buttons/Button';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { router } from 'expo-router';
import React, { Fragment, useState } from 'react';
import { View } from 'react-native';
import Single_Group_Overview from './bulk_payment_group_view.tsx/bulk_payment_group_view_components/Single_Group_Overview';
import Bulk_Transfer_Header from './bulk_transfer_view_components/Bulk_Transfer_Header';
import Empty_Bulk_State from './bulk_transfer_view_components/Empty_Bulk_State';
import Reusable_Bulk_List from './bulk_transfer_view_components/Reusable_Bulk_List';

const Bulk_Transfer_View = () => {
  const [dataLoading, setDataLoading] = useState(false);

  const {
    transfer_bulk,
    handle_bulk_transfer,
    clear_bulk,
    handle_review_modal,
    description,
    setDescription,
    verifyNowRef,
    companyID,
  } = bulk_payment_initial_page_model();

  return (
    <>
      <Body_Container
        navTitle="Bulk Transfer"
        MainContainer={bulk_transfer_styles.bodyContainer}
        contentStyleWrapper={bulk_transfer_styles.bodyContentWrapper}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        closing={true}
        onPress={() => router.replace('/dashboard/tab_screen')}
        children={
          <View style={bulk_transfer_styles.maiinContainer}>
            <Bulk_Transfer_Header
              title="Describe bulk for only bold"
              listTitle="Payment Group List"
              hasBulkItems={transfer_bulk?.length > 0}
              onClearAll={clear_bulk}
            />

            {!transfer_bulk || transfer_bulk?.length === 0 ? (
              <Empty_Bulk_State
                message={`Begin transferring money in bulk by adding\na Pay Group.`}
                buttonTitle="Add Payment Group"
                onPress={() => {
                  if (!companyID) {
                    verifyNowRef.current?.present();

                    return;
                  }

                  router.push(
                    '/dashboard/send_money/bulk_transfer/Bulk_Payment_Group',
                  );
                }}
                containerStyle={bulk_transfer_styles.emptyContainer}
              />
            ) : (
              <Fragment>
                <View>
                  <Reusable_Bulk_List
                    data={transfer_bulk}
                    loading={dataLoading}
                    renderItem={({ item, index }: any) => (
                      <Single_Group_Overview
                        key={index}
                        name={item.groupName}
                        amount={`${item.accounts.reduce(
                          (acc: number, account: any) => acc + account.amount,
                          0,
                        )}`}
                        openDeleteModal={() => handle_bulk_transfer(item)}
                      />
                    )}
                    onAddPress={() => {
                      if (!companyID) {
                        verifyNowRef.current?.present();

                        return;
                      }

                      router.push(
                        '/dashboard/send_money/bulk_transfer/Bulk_Payment_Group',
                      );
                    }}
                  />

                  <View style={{ paddingHorizontal: 20, width: '100%' }}>
                    <App_Text_Input_Field
                      title="Description (optional)"
                      placehoder="Description (optional)"
                      value={description}
                      handleChangeText={setDescription}
                      pasted={false}
                    />
                  </View>
                </View>
              </Fragment>
            )}
          </View>
        }
        LowerContent={
          <Fragment>
            {transfer_bulk?.length > 0 ? (
              <View style={{ paddingHorizontal: 20 }}>
                <App_Button
                  onPress={handle_review_modal}
                  title={'Make Payment'}
                />
              </View>
            ) : (
              <Fragment></Fragment>
            )}
          </Fragment>
        }
      />
    </>
  );
};

export default Bulk_Transfer_View;
