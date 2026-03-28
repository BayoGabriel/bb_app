import { amount_bills_review_modal_builder_styles } from "@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles";
import { fund_card_review_modal_build_type } from "@/types/components_types/modal_type";
import React, { Fragment } from "react";
import Amount_Bills_Review_Modal_Build from "../modal_builder/Amount_Bills_Review_Modal_Build";
import Slide_From_Down_Modal from "./Slide_From_Down_Modal";

const Fund_Card_Review_Modal = ({
  billsRef,
  reviewState,
  onPress,
  buttonDisable,
  buttonLoading,
  fundsChecker,
  mediumFundsChecker,
  image,
  bills,
  amount_value,
  amount,
  icon,
  onDismiss,
  currency,
}: fund_card_review_modal_build_type) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={billsRef}
        onDismiss={onDismiss}
        size={["70%"]}
        indicator_slide={"close"}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={amount_bills_review_modal_builder_styles.ComponentStyle}
      >
        <Amount_Bills_Review_Modal_Build
          reviewState={reviewState}
          onPress={onPress}
          buttonDisable={buttonDisable}
          buttonLoading={buttonLoading}
          fundsChecker={fundsChecker}
          mediumFundsChecker={mediumFundsChecker}
          image={image}
          bills={bills}
          amount_value={amount_value}
          amount={amount}
          icon={icon}
          currency={currency}
        />
        {/* <Fund_Card_Review_Modal
          reviewState={reviewState}
          onPress={onPress}
          buttonDisable={buttonDisable}
          buttonLoading={buttonLoading}
          fundsChecker={fundsChecker}
          mediumFundsChecker={mediumFundsChecker}
          image={image}
          bills={bills}
          amount_value={amount_value}
          amount={amount}
          icon={icon}
          currency={currency}
        /> */}
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Fund_Card_Review_Modal;
