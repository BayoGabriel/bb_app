import Bills_Pay_Button from '@/components/ui/buttons/Bills_Pay_Button';
import { COLORS } from '@/constants/Colors';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_amount_center_button_type } from '@/types/dashboard_types/bills_view_types';
import React from 'react';

const Send_Amount_Button = ({
  transaction_indicator,
  handlePreview,
  amount,
}: bills_amount_center_button_type) => {
  return (
    <Bills_Pay_Button
      buttonTitle="Continue"
      transaction_indicator={transaction_indicator}
      handlePress={handlePreview}
      animationStyle={
        bills_airtime_amount_payment_screen_styles.bottomContainer
      }
      buttonStyle={{ backgroundColor: COLORS.Primary }}
      amount={amount}
    />
  );
};

export default Send_Amount_Button;
