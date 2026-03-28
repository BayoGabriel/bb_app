import transactions_details_model from '@/api/models/dashboard_model/transactions_model/transaction_details_model';
import App_Button from '@/components/ui/buttons/Button';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { transaction_details_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_view_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Transaction_Details_Card from './transaction_detail_components/Transaction_Details_Card';

const Transaction_Details_View = () => {
  const {
    transaction,
    formattedData,
    on_refund,
    openRefundModal,
    photoModalRef,
    viewRef,
    send_receipt,
    set_send_receipt,
  } = transactions_details_model();

  console.log(transaction?.category, 'transaction?.category');

  return (
    <Fragment>
      <Body_Container
        navTitle="Transaction Details"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={transaction_details_styles.container}
        children={
          <View>
            <Transaction_Details_Card
              ref={viewRef}
              case_type={transaction?.category}
              data={formattedData}
              transaction={transaction}
              on_refund={on_refund}
              openRefundModal={openRefundModal}
              send_receipt={send_receipt}
            />
          </View>
        }
        LowerContent={
          <View style={{ marginHorizontal: SIZES.large }}>
            <App_Button
              title="Share Receipt"
              onPress={() => {
                if (
                  transaction?.category !== 'transfer' &&
                  transaction?.category !== 'bill' &&
                  transaction?.category !== 'funding'
                ) {
                  return;
                }

                set_send_receipt(true);
                photoModalRef.current?.expand();
              }}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Transaction_Details_View;
