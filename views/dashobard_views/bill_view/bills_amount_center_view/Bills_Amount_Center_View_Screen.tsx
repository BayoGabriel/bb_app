import dashboard_bills_airtime_network_amount_center_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_amount_center_model';
import Animation from '@/components/widget/Animation';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Bills_Amount_Center_Amount_Keypad from './bills_amount_center_view_components/Bills_Amount_Center_Amount_Keypad';
import Bills_Amount_Center_Button from './bills_amount_center_view_components/Bills_Amount_Center_Button';
import Bills_Amount_Center_Details_Top_Card from './bills_amount_center_view_components/Bills_Amount_Center_Details_Top_Card';

const Bills_Amount_Center_View_Screen = () => {
  const {
    amount,
    set_amount,
    params,
    transaction_indicator,
    validateAmount,
    handle_submit_request,
    set_transaction_indicator,
    balance,
  } = dashboard_bills_airtime_network_amount_center_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Pay for"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={bills_airtime_amount_payment_screen_styles.hdd}>
            <App_Gap_Content_Seperator
              containerOne={
                <Animation
                  style={
                    bills_airtime_amount_payment_screen_styles.topContainer
                  }
                  Component={
                    <Bills_Amount_Center_Details_Top_Card params={params} />
                  }
                />
              }
              containerTwo={
                <Animation
                  Component={
                    <Bills_Amount_Center_Amount_Keypad
                      amount={amount}
                      params={params}
                      validateAmount={validateAmount}
                      set_amount={set_amount}
                      setLoaderModalIndicator={set_transaction_indicator}
                      balance={balance}
                    />
                  }
                />
              }
              gap={0}
            />
          </View>
        }
        LowerContent={
          <Bills_Amount_Center_Button
            transaction_indicator={transaction_indicator}
            handlePreview={handle_submit_request}
            amount={amount}
          />
        }
      />
    </Fragment>
  );
};

export default Bills_Amount_Center_View_Screen;
