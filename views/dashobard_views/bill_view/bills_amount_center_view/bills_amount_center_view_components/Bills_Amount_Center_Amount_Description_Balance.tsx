import Custom_Keyboard_Input from '@/components/shared/Custom_Keyboard_Input';
import Wallet_Max_Container from '@/components/widget/WalletMaxContainer';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_amount_center_amount_description_balance_type } from '@/types/dashboard_types/bills_view_types';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Bills_Amount_Center_Amount_Description_Balance = ({
  inputValue,
  params,
  balance,
}: bills_amount_center_amount_description_balance_type) => {
  return (
    <Fragment>
      <View style={{ gap: 10 }}>
        <Wallet_Max_Container
          details="Enter Amount"
          max={false}
          maxContainer={bills_airtime_amount_payment_screen_styles.maxContainer}
        />

        <Custom_Keyboard_Input
          inputValue={inputValue}
          currency={`${params?.symbol}`}
          balanceChecker={'Your Balance'}
          balance={balance || 0}
        />
      </View>
    </Fragment>
  );
};

export default Bills_Amount_Center_Amount_Description_Balance;
