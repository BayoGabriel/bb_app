import Custom_Refactored_Keyboard from "@/components/ui/Custom_Currency_Keyboard";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { bills_amount_center_amount_keypad_props } from "@/types/dashboard_types/bills_view_types";
import React, { Fragment } from "react";
import { useWindowDimensions, View } from "react-native";

const Verify_Payment_Pin_Keyboard = ({
  amount,
  validateAmount,
  set_amount,
  setLoaderModalIndicator,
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
        <View
          style={bills_airtime_amount_payment_screen_styles.keyboard_container}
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
      </View>
    </Fragment>
  );
};

export default Verify_Payment_Pin_Keyboard;
