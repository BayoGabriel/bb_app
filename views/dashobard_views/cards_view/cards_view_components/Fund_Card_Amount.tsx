import Custom_Keyboard_Input from "@/components/shared/Custom_Keyboard_Input";
import Wallet_Max_Container from "@/components/widget/WalletMaxContainer";
import { bills_airtime_amount_payment_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen";
import { fund_card_amount_description_balance_type } from "@/types/dashboard_types/card_views_types";
import React, { Fragment } from "react";
import { View } from "react-native";

const Fund_Card_Amount = ({
  inputValue,
  params,
  balance,
}: fund_card_amount_description_balance_type) => {
  return (
    <Fragment>
      <View style={{ gap: 10 }}>
        <Wallet_Max_Container
          details="Amount"
          max={true}
          maxContainer={bills_airtime_amount_payment_screen_styles.maxContainer}
          text="Max"
        />

        <Custom_Keyboard_Input
          inputValue={inputValue}
          currency={"₦"}
          balanceChecker={"Your Balance"}
          balance={balance || 0}
          currencyTitle={"USD"}
        />
      </View>
    </Fragment>
  );
};

export default Fund_Card_Amount;
