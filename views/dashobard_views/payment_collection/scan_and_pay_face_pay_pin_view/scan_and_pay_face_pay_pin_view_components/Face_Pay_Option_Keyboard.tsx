import Auth_Custom_Keyboard from "@/components/ui/keyboard/Auth_Custom_Keyboard";
import useKeyboard from "@/hooks/useKeyboard";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { pin_type } from "@/types/auth_types/general_auth_type";
import React, { Fragment } from "react";
import { useWindowDimensions, View } from "react-native";

const Face_Pay_Option_Keyboard = ({
  setPin
}: pin_type) => {
  const { height } = useWindowDimensions();

  const keyboardOpen = useKeyboard();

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
          {!keyboardOpen && (
            <Auth_Custom_Keyboard
              emptyButton={true}
              setPin={setPin}
              onFinger={() => {
                // authenticate();
              }}
            />
          )}
        </View>
      </View>
    </Fragment>
  );
};

export default Face_Pay_Option_Keyboard;
