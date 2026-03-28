import transactions_model from "@/api/models/dashboard_model/transactions_model/transactions_model";
import Custom_Refactored_Keyboard from "@/components/ui/Custom_Currency_Keyboard";
import { SIZES } from "@/constants/font_size";
import { OTP_Screen_Style } from "@/styles/auth_styles/otp_screen_style";
import React, { useState } from "react";
import { View } from "react-native";
import Title_Content_Pair from "../shared/Title_Content_Pair";
import Pass_Code_Otp_Input from "../ui/otp_inputs/Pass_Code_Otp_Input";

const Transaction_Form_Pin_Content = () => {
  const { amount, validateAmount, set_amount } = transactions_model();
  const [pin, setPin] = useState(0);

  return (
    <View>
      {/* <View> */}
      <View
        style={{
          flexDirection: "column",
          gap: 20,
          marginHorizontal: SIZES.xlxLarge,
          alignItems: "center",
          marginTop: SIZES.large,
        }}
      >
        <Title_Content_Pair
          title={"Enter Transaction PIN"}
          content={"Please enter your 6-digit PIN to continue."}
          titleStyle={OTP_Screen_Style.titleStyle}
          contentStyle={OTP_Screen_Style.desciptionTitle}
          gap={6}
        />
        <Pass_Code_Otp_Input
          code={amount}
          secureTextEntry={true}
          type="passcode"
        />
      </View>
      <View style={{ marginHorizontal: "auto", marginTop: SIZES.xlxLarge }}>
        <Custom_Refactored_Keyboard
          emptyButton={false}
          dot={true}
          debounced={validateAmount}
          setValue={set_amount}
          value={amount}
          setLoaderModalIndicator={() => {}}
        />
      </View>
    </View>
  );
};

export default Transaction_Form_Pin_Content;
