import { CHICKEN_REPUBLIC_LOGO } from '@/assets';
import App_Button from '@/components/ui/buttons/Button';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { action_buttons_styles } from '@/styles/dashboard_styles/payment_collection_styles/action_button_styles';
import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import Merchant_Card from '../scan_to_pay_view/scan_to_pay_view_components/Merchant_Card';
import Payment_Detail_Card from '../scan_to_pay_view/scan_to_pay_view_components/Payment_Detail_Card';
import Payment_Status_Info_Card from './payment_status_view_components/Payment_Status_Info_Card';

const Payment_Status_View = () => {
  const details = [
    {
      label: 'Amount Paid',
      value: <Currency_Formatter value={500} currency="₦" />,
    },
    { label: 'Note', value: 'Groceries' },
    { label: 'Payment Method', value: 'Boldswitch Transfer' },
  ];

  return (
    <Fragment>
      <Body_Container
        navTitle="Scan and Pay"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={styles.container}
        children={
          <View
            style={{
              alignItems: 'center',
              flexDirection: 'column',
              gap: 4,
              padding: SIZES.large,
            }}
          >
            <Payment_Status_Info_Card />
            <Merchant_Card
              name="Chicken Republic, Karu"
              account={'70673452637'}
              amount={50000}
              order_Id={'ChR2829099021'}
              logo={CHICKEN_REPUBLIC_LOGO}
              style={{ backgroundColor: 'white' }}
            />
            <Payment_Detail_Card details={details} />
          </View>
        }
        LowerContent={
          <View style={action_buttons_styles.row}>
            <View style={{ width: '48%' }}>
              <App_Button
                style={[
                  action_buttons_styles.button,
                  { backgroundColor: COLORS.buttonFaintBGColor },
                ]}
                titleColor={COLORS.greyBlue}
                title="Cancel"
                backgroundColor={COLORS.buttonFaintBGColor}
                onPress={() => {}}
              />
            </View>
            <View style={{ width: '48%' }}>
              <App_Button
                style={[
                  action_buttons_styles.button,
                  { backgroundColor: COLORS.primaryBlack },
                ]}
                title="Try Again"
                onPress={() => {}}
                titleColor={COLORS.white}
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Payment_Status_View;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.snowWhite,
    paddingHorizontal: 0,
  },
});
