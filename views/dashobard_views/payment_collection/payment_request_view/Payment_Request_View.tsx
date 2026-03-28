import payment_request_model from '@/api/models/dashboard_model/collect_payment_model/payment_request_model';
import { CHICKEN_REPUBLIC_LOGO, Wallet_Icon } from '@/assets';
import Add_Funds_Toggle from '@/components/ui/Add_Funds_Toggle';
import App_Button from '@/components/ui/buttons/Button';
import Get_Comfirmation_Container from '@/components/widget/Get_Comfirmation_Container';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Merchant_Card from '../scan_to_pay_view/scan_to_pay_view_components/Merchant_Card';
import Payment_Detail_Card from '../scan_to_pay_view/scan_to_pay_view_components/Payment_Detail_Card';

const Payment_Request_View = () => {
  const { details, handle_press } = payment_request_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Payment Request"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={bills_first_screen_styles.mainContainer_Style_White}
        children={
          <View
            style={[
              scan_to_pay_styles.mainContainer,
              { backgroundColor: COLORS.white },
            ]}
          >
            <Merchant_Card
              custom
              name="Chicken Republic, Karu"
              account="0123456789"
              amount={600}
              order_Id="ChR2829099021"
              logo={CHICKEN_REPUBLIC_LOGO}
            />

            <Payment_Detail_Card details={details} />

            <Get_Comfirmation_Container
              Image_Icon={Wallet_Icon}
              title={'NGN Wallet'}
              content={`Available: `}
              symbol={'N'}
              sepertor={true}
              amount={600}
              amountAvailable=""
              Icon={
                <Add_Funds_Toggle
                  amountValue={600}
                  onAddPress={() => {
                    console.log('Add funds clicked');
                  }}
                  styles={{
                    iconButton:
                      amount_bills_review_modal_builder_styles.iconStyle,
                    iconText:
                      amount_bills_review_modal_builder_styles.iconTextStyle,
                    checkedCircle:
                      amount_bills_review_modal_builder_styles.checkedCircle,
                  }}
                />
              }
            />
          </View>
        }
        LowerContent={
          <View style={scan_to_pay_styles.mainContainer}>
            <App_Button
              title="Pay Now"
              titleColor={COLORS.white}
              backgroundColor={COLORS.RareBlue}
              onPress={handle_press}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Payment_Request_View;
