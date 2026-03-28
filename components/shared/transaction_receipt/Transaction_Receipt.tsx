import React, { forwardRef, Fragment } from 'react';
import { View } from 'react-native';
import Receipt_Details from './Receipt_Details';
import Reciept_Header from './Transaction_Receipt_Header';
import Reciept_Wrapper from './Transaction_Receipt_Wrapper';

const Transaction_Receipt = forwardRef<any, any>(({ details, data }, ref) => {
  return (
    <Fragment>
      <View ref={ref} collapsable={false}>
        <Reciept_Wrapper
          children={
            <View>
              <Reciept_Header details={details} />

              <Receipt_Details data={data} />
            </View>
          }
        />
      </View>
    </Fragment>
  );
});

export default Transaction_Receipt;
