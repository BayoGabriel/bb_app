import { transaction_receipt_styles_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_receipt_header_styles';
import { transfer_transaction_receipt_type } from '@/types/general_types/general_type';
import Click_To_Copy_Text_Component from '@/views/dashobard_views/transactions_history/receipt/Click_To_Copy_Text_Component';
import Detail_Label from '@/views/dashobard_views/transactions_history/receipt/Detail_Label';
import React from 'react';
import { View } from 'react-native';

const Receipt_Details = ({ data }: transfer_transaction_receipt_type) => {
  return (
    <View style={transaction_receipt_styles_styles.container}>
      {data?.map((item, key) => (
        <>
          {item?.type === 'text' ? (
            <Detail_Label
              key={key}
              title={item?.label}
              subtitle={item?.content}
              rowContainer={transaction_receipt_styles_styles.rowContainer}
              titleStyle={transaction_receipt_styles_styles.titleStyle}
              subtitleStyle={transaction_receipt_styles_styles.subtitleStyle}
            />
          ) : (
            <Click_To_Copy_Text_Component
              title={item?.label}
              subtitle={item?.content}
              onPress={() => {}}
              txIdWrapperTitle={transaction_receipt_styles_styles.titleStyle}
              txIdWrapperContentTitle={
                transaction_receipt_styles_styles.subtitleStyle
              }
              txIdWrapperStyle={
                transaction_receipt_styles_styles.txIdWrapperStyle
              }
            />
          )}
        </>
      ))}

      {/* <Detail_Label
        title={'Service Provider'}
        subtitle={details?.billData?.serviceID}
        rowContainer={transaction_receipt_styles_styles.rowContainer}
        titleStyle={transaction_receipt_styles_styles.titleStyle}
        subtitleStyle={transaction_receipt_styles_styles.subtitleStyleTime}
      />

      <Detail_Label
        title={'Recipient Mobile'}
        subtitle={details?.billData?.billerNumber}
        rowContainer={transaction_receipt_styles_styles.rowContainer}
        titleStyle={transaction_receipt_styles_styles.titleStyle}
        subtitleStyle={transaction_receipt_styles_styles.subtitleStyle}
      /> */}
    </View>
  );
};

export default Receipt_Details;
