import Custom_Refactored_Keyboard from "@/components/ui/Custom_Currency_Keyboard";
import App_Gap_Content_Seperator from "@/components/widget/App_Gap_Content_Seperator";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { fund_card_amount_keypad_props } from "@/types/dashboard_types/card_views_types";
import React, { Fragment } from "react";
import { useWindowDimensions, View } from "react-native";
import Fund_Card_Amount from "./Fund_Card_Amount";

const Fund_Card_Amount_Keypad = ({
  amount,
  params,
  validateAmount,
  set_amount,
  setLoaderModalIndicator,
  balance,
}: fund_card_amount_keypad_props) => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <View
        style={[
          bills_airtime_amount_payment_screen_styles.middlesContainer,
          { height: height * 0.8 },
        ]}
      >
        <App_Gap_Content_Seperator
          containerOne={
            <Fund_Card_Amount
              inputValue={amount}
              params={params}
              balance={balance}
            />
          }
          containerTwo={
            <View
              style={
                bills_airtime_amount_payment_screen_styles.keyboard_container
              }
            >
              <Custom_Refactored_Keyboard
                emptyButton={false}
                dot={true}
                debounced={validateAmount}
                setValue={set_amount}
                value={amount}
                setLoaderModalIndicator={setLoaderModalIndicator}
              />
            </View>
          }
          gap={70}
        />
      </View>
    </Fragment>
  );
};

export default Fund_Card_Amount_Keypad;
