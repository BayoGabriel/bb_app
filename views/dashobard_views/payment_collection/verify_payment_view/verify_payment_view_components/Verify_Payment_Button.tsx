import Bills_Pay_Button from '@/components/ui/buttons/Bills_Pay_Button';
import { COLORS } from '@/constants/Colors';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_amount_center_button_type } from '@/types/dashboard_types/bills_view_types';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Verify_Payment_Button = ({
  transaction_indicator,
  handlePreview,
  amount,
}: bills_amount_center_button_type) => {
  return (
    <Fragment>
      <View style={bills_airtime_amount_payment_screen_styles.button_bottom}>
        <View>
        <Bills_Pay_Button
            buttonTitle="Confirm"
            transaction_indicator={transaction_indicator}
            handlePress={handlePreview}
            animationStyle={bills_airtime_amount_payment_screen_styles.bottomContainer}
            buttonStyle={{
              backgroundColor: amount && amount !== "0" ? COLORS.Primary : COLORS.grey,
              opacity: amount && amount !== "0" ? 1 : 0.5,
            }}
            amount={amount}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Verify_Payment_Button;
