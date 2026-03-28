import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { transaction_title_details } from '@/helper_functions/dashboard_helper_function/dashboard_transaction_helper_function/transaction_list_helper_function';
import {
  transaction_details_header_styles,
  transaction_header_adv_styles,
} from '@/styles/dashboard_styles/transaction_history_styles/transaction_view_styles';
import { transaction_detail_header } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';

const Transaction_Detail_Header = ({
  data,
  image,
  price,
  status,
  date,
  entry,
  symbol = '₦',
}: transaction_detail_header) => {
  const entryState = entry === 'CREDIT' ? '+' : '-';
  const isCredit = entry === 'CREDIT';

  return (
    <View style={[transaction_details_header_styles.container, { gap: 10 }]}>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <View style={[transaction_header_adv_styles.imageOuterContainer]}>
          <View style={[transaction_header_adv_styles.imageContainer]}>
            <>{image}</>
          </View>
        </View>

        <App_Text
          title={
            transaction_title_details(data)?.length > 20
              ? `${transaction_title_details(data)?.slice(0, 20)}...`
              : transaction_title_details(data)
          }
          style={transaction_details_header_styles.customerName}
        />
      </View>

      <View style={{ alignItems: 'center', gap: 13 }}>
        <View style={transaction_header_adv_styles.amountContainer}>
          <App_Text
            title={entryState}
            style={[
              transaction_details_header_styles.price,
              isCredit
                ? transaction_header_adv_styles.creditText
                : transaction_header_adv_styles.debitText,
            ]}
          />

          <Currency_Formatter
            value={price?.toString()}
            currency={symbol}
            textStlyes={[
              transaction_details_header_styles.price,
              isCredit
                ? transaction_header_adv_styles.creditText
                : transaction_header_adv_styles.debitText,
            ]}
          />
        </View>

        <View
          style={[
            transaction_details_header_styles.successfulView,
            status === 'completed' &&
              transaction_header_adv_styles.statusCompleted,
            status === 'processing' &&
              transaction_header_adv_styles.statusProcessing,
            status === 'awaiting' &&
              transaction_header_adv_styles.statusAwaiting,
            status === 'failed' && transaction_header_adv_styles.statusFailed,
          ]}
        >
          <App_Text
            title={status === 'completed' ? 'Successful Transaction' : status}
            style={[
              transaction_details_header_styles.successful,
              status === 'completed' &&
                transaction_details_header_styles.success_text_color,
              status === 'processing' &&
                transaction_header_adv_styles.statusProcessing,
              status === 'awaiting' &&
                transaction_header_adv_styles.statusAwaiting,
              status === 'failed' && transaction_header_adv_styles.statusFailed,
            ]}
          />
        </View>
      </View>

      <App_Text title={date} style={transaction_details_header_styles.date} />
    </View>
  );
};

export default Transaction_Detail_Header;
