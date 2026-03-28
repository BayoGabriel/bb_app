import send_amount_model from '@/api/models/dashboard_model/send_money_model/send_amount_model';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import React from 'react';
import { View } from 'react-native';
import Send_Amount_Button from './Send_Amount_Button';

const Set_Amount_And_Button = () => {
  const { amount, transaction_indicator, handle_review_payout } =
    send_amount_model();

  return (
    <View style={bills_airtime_amount_payment_screen_styles.button_bottom}>
      <Send_Amount_Button
        transaction_indicator={transaction_indicator}
        handlePreview={handle_review_payout}
        amount={amount}
      />
    </View>
  );
};

export default Set_Amount_And_Button;
