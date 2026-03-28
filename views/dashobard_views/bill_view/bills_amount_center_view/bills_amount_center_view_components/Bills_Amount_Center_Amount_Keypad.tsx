import Custom_Refactored_Keyboard from "@/components/ui/Custom_Currency_Keyboard";
import App_Gap_Content_Seperator from "@/components/widget/App_Gap_Content_Seperator";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { bills_amount_center_amount_keypad_props } from "@/types/dashboard_types/bills_view_types";
import React, { Fragment } from "react";
import { useWindowDimensions, View } from "react-native";
import Bills_Amount_Center_Amount_Description_Balance from "./Bills_Amount_Center_Amount_Description_Balance";

const Bills_Amount_Center_Amount_Keypad = ({
  amount,
  params,
  validateAmount,
  set_amount,
  setLoaderModalIndicator,
  balance,
}: bills_amount_center_amount_keypad_props) => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <View
        style={[
          bills_airtime_amount_payment_screen_styles.middlesContainer,
          { height: height * 0.7 },
        ]}
      >
        <App_Gap_Content_Seperator
          containerOne={
            <Bills_Amount_Center_Amount_Description_Balance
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

export default Bills_Amount_Center_Amount_Keypad;
