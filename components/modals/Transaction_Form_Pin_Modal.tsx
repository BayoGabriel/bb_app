import { amount_bills_review_modal_builder_styles } from "@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles";
import { transaction_pin_type } from "@/types/components_types/widget_type";
import React, { Fragment } from "react";
import Slide_From_Down_Modal from "./Slide_From_Down_Modal";
import Transaction_Form_Pin_Content from "./Transaction_Form_Pin_Content";

const Transaction_Form_Pin_Modal = ({
  transactionPinRef,
  onDismiss,
}: //   submitOfficeSalary,
transaction_pin_type) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={transactionPinRef}
        onDismiss={onDismiss}
        size={["70%"]}
        indicator_slide={"close"}
        modalStyle={{
          alignSelf: "center",
          width: "95%",
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 30,
        }}
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={[
          amount_bills_review_modal_builder_styles.ComponentExpressStyle,
        ]}
      >
        <Transaction_Form_Pin_Content />
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Transaction_Form_Pin_Modal;
