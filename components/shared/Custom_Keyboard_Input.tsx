import { COLORS } from "@/constants/Colors";
import { custom_keyboard_input_styles } from "@/styles/components_styles/shared_styles/custom_keyboard_input_styles";
import { custom_keyboard_input_type } from "@/types/components_types/shared_types";
import React from "react";
import { View } from "react-native";
import Balance_Currency_Component from "../ui/Balance_Currency_Component";
import App_Text from "../ui/Text";
import {
  Currency_Formatter,
  Inupt_Number_Formattered,
} from "../widget/CurrencyFormatter";

const Custom_Keyboard_Input = ({
  inputValue,
  currency,
  balance,
  currencyTitle,
}: custom_keyboard_input_type) => {
  return (
    <View style={[custom_keyboard_input_styles.inputRow, { gap: 4 }]}>
      <View style={custom_keyboard_input_styles.rowCenter}>
        <App_Text
          title={currency}
          style={custom_keyboard_input_styles.nairaStyle}
        />

        <Inupt_Number_Formattered value={inputValue} />
      </View>

      <View style={custom_keyboard_input_styles.balanceContainer}>
        <Balance_Currency_Component
          currency={currency}
          currencyTitle={currencyTitle || "NGN"}
          component={true}
          componentItem={
            <Currency_Formatter
              value={balance}
              currency={`${currency}`}
              textStlyes={[
                custom_keyboard_input_styles.desciptionTitle,
                { color: COLORS.Primary },
              ]}
            />
          }
          onPress={() => {}}
          indicatorshow={false}
        />
      </View>
    </View>
  );
};

export default Custom_Keyboard_Input;
