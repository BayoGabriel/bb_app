import set_payment_model from '@/api/models/dashboard_model/collect_payment_model/set_payment_model';
import Animation from '@/components/widget/Animation';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import Set_Payment_Amount_Keyboard from './set_payment_components/Set_Payment_Amount_Keyboard';
import Set_Payment_Center_Button from './set_payment_components/Set_Payment_Center_Button';
import Set_Payment_Center_Details_Top_Card from './set_payment_components/Set_Payment_Center_Details_Top_Card';

const Set_Payment_View = () => {
  const {
    amount,
    set_amount,
    transaction_indicator,
    validateAmount,
    handle_payment_payload,
    set_transaction_indicator,
    balance,
  } = set_payment_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Set Payment"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={styles.container}
        children={
          <View>
            <App_Gap_Content_Seperator
              containerOne={
                <Animation
                  style={
                    bills_airtime_amount_payment_screen_styles.topContainer
                  }
                  Component={<Set_Payment_Center_Details_Top_Card />}
                />
              }
              containerTwo={
                <Animation
                  Component={
                    <Set_Payment_Amount_Keyboard
                      amount={amount}
                      validateAmount={validateAmount}
                      set_amount={set_amount}
                      setLoaderModalIndicator={set_transaction_indicator}
                      balance={balance}
                    />
                  }
                />
              }
              gap={15}
            />
          </View>
        }
        LowerContent={
          <Set_Payment_Center_Button
            transaction_indicator={transaction_indicator}
            handlePreview={handle_payment_payload}
            amount={amount}
          />
        }
      />
    </Fragment>
  );
};

export default Set_Payment_View;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 0,
  },
});
