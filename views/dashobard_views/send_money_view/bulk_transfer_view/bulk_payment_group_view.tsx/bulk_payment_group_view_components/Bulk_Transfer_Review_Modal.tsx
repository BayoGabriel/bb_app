import bulk_transfer_model from "@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_transfer_model";
import Bills_Amount_Review_Screen_Modal from "@/components/screen_modals/Bills_Amount_Review_Screen_Modal";
import { Fragment } from "react";

const Bulk_Transfer_Review_Modal = () => {
  const { selectedCurrency, userBalance, transactionReviewRef } =
    bulk_transfer_model();
  return (
    <Fragment>
      <Bills_Amount_Review_Screen_Modal
        params={{
          title: "Bank Transfer",
          serviceCategory: "bank-transfer",
          symbol: selectedCurrency.code === "NGN" ? "₦" : "$",
          inputedNumber: "01233456789",
          image_state: "ALAT by WEMA",
          convinience_fee: "1.5 %",
        }}
        inputValue={"1000"}
        balance={{ balance: { NGN: userBalance.NGN } }}
        reviewScreenModal={transactionReviewRef}
        reward={0}
        handlePayout={() => {
          transactionReviewRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Bulk_Transfer_Review_Modal;
