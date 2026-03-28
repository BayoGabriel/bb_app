import send_amount_model from "@/api/models/dashboard_model/send_money_model/send_amount_model";
import App_Text_Input_Field from "@/components/ui/App_Text_Input_Field";
import Custom_Currency_Keyboard from "@/components/ui/Custom_Currency_Keyboard";
import useKeyboard from "@/hooks/useKeyboard";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { set_payment_styles } from "@/styles/dashboard_styles/set_payment_styles";
import React from "react";
import { View } from "react-native";

const Send_Amount_Keyboard = () => {
  const {
    amount,
    setAmount,
    validateAmount,
    setModalLoader,
    description,
    setDescription,
    set_transaction_indicator,
  } = send_amount_model();

  const keyboardOpen = useKeyboard();

  return (
    <View style={set_payment_styles.containerStyleAdv}>
      <View style={{ paddingHorizontal: 20, width: "100%" }}>
        <App_Text_Input_Field
          title="Description (optional)"
          placehoder="Description (optional)"
          value={description}
          handleChangeText={setDescription}
          pasted={false}
        />
      </View>

      {!keyboardOpen && (
        <View
          style={bills_airtime_amount_payment_screen_styles.keyboard_container}
        >
          <Custom_Currency_Keyboard
            emptyButton={false}
            dot={true}
            value={amount}
            setValue={setAmount}
            debounced={validateAmount}
            setLoaderModalIndicator={set_transaction_indicator}
          />
        </View>
      )}
    </View>
  );
};

export default Send_Amount_Keyboard;
