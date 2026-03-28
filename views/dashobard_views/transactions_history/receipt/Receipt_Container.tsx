import Reciept_Header from '@/components/shared/transaction_receipt/Transaction_Receipt_Header';
import { receipt_container_type } from '@/types/dashboard_types/transaction_view_types';
import React, { forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Receipt_Data from './Receipt_Data';
import Reciept_Wrapper from './Receipt_Wrapper';

const Receipt_Container = forwardRef<any, receipt_container_type>(
  ({ details, data, sliceData }, ref) => {
    return (
      <View ref={ref} collapsable={false}>
        <Reciept_Wrapper
          children={
            <View>
              <Reciept_Header details={details} />

              <Receipt_Data
                data={data}
                details={details}
                sliceData={sliceData}
              />
            </View>
          }
        />
      </View>
    );
  },
);

export default Receipt_Container;

const styles = StyleSheet.create({});
