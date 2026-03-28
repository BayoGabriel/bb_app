import { transaction_details_result } from '@/helper_functions/dashboard_helper_function/dashboard_transaction_helper_function/transaction_details_helper_function';
import { transaction_details_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_view_styles';
import { transaction_details_type } from '@/types/dashboard_types/transaction_view_types';
import { slice_data } from '@/utils/get_initial';
import Payment_Detail_Card from '@/views/dashobard_views/payment_collection/scan_to_pay_view/scan_to_pay_view_components/Payment_Detail_Card';
import moment from 'moment';
import React, { forwardRef } from 'react';
import { View } from 'react-native';
import Receipt_Container from '../../receipt/Receipt_Container';
import More_ACtion_Buttons from './More_ACtion_Buttons';
import Transaction_Detail_Header from './Transaction_Detail_Header';
import { Transaction_Details_By_Case } from './Transaction_Details_Type';
import Transaction_Icon_State from './Transaction_State_Image';

const Transaction_Details_Card = forwardRef<any, transaction_details_type>(
  (
    {
      case_type = 'transfer',
      data = {},
      transaction,
      on_refund,
      openRefundModal,
      send_receipt,
    },
    ref,
  ) => {
    const getCaseType = () => {
      if (data.entry === 'CREDIT' && case_type === 'transfer') {
        return 'funding';
      }
      return case_type;
    };

    const actualCaseType = getCaseType();

    const { details1, details2 } = Transaction_Details_By_Case(
      actualCaseType,
      data,
    );

    return (
      <View style={transaction_details_styles.fullcontainer}>
        <Transaction_Detail_Header
          data={transaction}
          image={<Transaction_Icon_State item={transaction} />}
          price={data.amount}
          status={data.status}
          date={moment(data.timeStamp).format('MMM DD, YYYY hh:mm A')}
          entry={data.entry}
          symbol="₦"
        />

        <View style={transaction_details_styles.cardContainer}>
          <Payment_Detail_Card details={details1} />

          <View style={transaction_details_styles.dash} />

          <Payment_Detail_Card details={details2} title="More Details" />
        </View>

        {transaction?.isRefundable && transaction?.status !== 'refunded' && (
          <More_ACtion_Buttons
            on_refund={on_refund}
            openRefundModal={openRefundModal}
          />
        )}

        {send_receipt && (
          <Receipt_Container
            ref={ref}
            details={transaction}
            data={transaction_details_result(transaction)}
            sliceData={slice_data}
          />
        )}
      </View>
    );
  },
);

export default Transaction_Details_Card;
