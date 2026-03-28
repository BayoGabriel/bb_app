import App_Button from '@/components/ui/buttons/Button';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_amount_center_button_type } from '@/types/dashboard_types/bills_view_types';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Face_Pay_Option_Button = ({
  transaction_indicator,
  handlePreview,
  amount,
}: bills_amount_center_button_type) => {
  return (
    <Fragment>
      <View style={bills_airtime_amount_payment_screen_styles.button_bottom}>
        <View>
          <App_Button
            title={'Confirm'}
            disable={transaction_indicator || Number(amount.length) !== 6}
            loading={transaction_indicator}
            onPress={handlePreview}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Face_Pay_Option_Button;
