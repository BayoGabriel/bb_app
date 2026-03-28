import Animation from '@/components/widget/Animation';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import set_payment_model from '@/api/models/dashboard_model/collect_payment_model/set_payment_model';
import { COLORS } from '@/constants/Colors';
import Verify_Payment_Pin_Keyboard from './verify_payment_view_components/Verify_Payment_Pin_Keyboard';
import Verify_Payment_Button from './verify_payment_view_components/Verify_Payment_Button';
import Verify_Payment_Top_Container from './verify_payment_view_components/Verify_Payment_Top_Container';

const Verify_Payment_View = () => {
  const {
    amount,
    set_amount,
    params,
    transaction_indicator,
    validateAmount,
    handle_submit_request,
    set_transaction_indicator,
    balance,
  } = set_payment_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Verify Transaction"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={styles.container}
        children={
          <View>
            <App_Gap_Content_Seperator
              containerOne={
                <Animation
                  style={
                    bills_airtime_amount_payment_screen_styles.topContainer
                  }
                  Component={
                    <View style={{padding: 20}}>
                      <Verify_Payment_Top_Container 
                        pin={amount}
                      />
                    </View>
                  }
                />
              }
              containerTwo={
                <Animation
                  Component={
                    <Verify_Payment_Pin_Keyboard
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
          <Verify_Payment_Button
            transaction_indicator={transaction_indicator}
            handlePreview={handle_submit_request}
            amount={amount}
          />
        }
      />
    </Fragment>
  );
};

export default Verify_Payment_View;



const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 0,
  },
})