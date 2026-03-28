import cards_model from "@/api/models/dashboard_model/cards_model/cards_model";
import Animation from "@/components/widget/Animation";
import Body_Container from "@/layouts/Body_Container";
import { bills_first_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles";
import bulk_transfer_styles from "@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles";
import React, { Fragment } from "react";
import Bills_Amount_Center_Button from "../../bill_view/bills_amount_center_view/bills_amount_center_view_components/Bills_Amount_Center_Button";
import Fund_Card_Amount_Keypad from "../cards_view_components/Fund_Card_Amount_Keypad";

const Card_Withdraw_View = () => {
  const {
    amount,
    set_amount,
    transaction_indicator,
    set_transaction_indicator,
    validateAmount,
    handleOpenFundCardModal,
  } = cards_model();
  return (
    <Fragment>
      <Body_Container
        navTitle="Withdraw Card"
        MainContainer={bulk_transfer_styles.bodyContainer}
        contentStyleWrapper={bulk_transfer_styles.bodyContentWrapper}
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        children={
          <Animation
            Component={
              <Fund_Card_Amount_Keypad
                amount={amount}
                params={"₦"}
                validateAmount={validateAmount}
                set_amount={set_amount}
                setLoaderModalIndicator={() => {}}
                balance={2}
              />
            }
          />
        }
        LowerContent={
          <Bills_Amount_Center_Button
            transaction_indicator={false}
            handlePreview={handleOpenFundCardModal}
            amount={2}
          />
        }
      />
    </Fragment>
  );
};

export default Card_Withdraw_View;
