import cards_model from "@/api/models/dashboard_model/cards_model/cards_model";
import Auth_Loader_Error_Wrapper from "@/components/layouts/Auth_Loader_Error_Wrapper";
import Physical_Card_Modal from "@/components/modals/Physical_Card_Modal";
import Review_Card_Request_Modal from "@/components/modals/Review_Card_Request_Modal";
import Fund_Card_Review_Screen_Modal from "@/components/screen_modals/Fund_Card_Review_Screen_Modal";
import { children_Props } from "@/types/general_types/general_type";
import React, { Fragment } from "react";

const Card_First_View_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    physicalCardModalRef,
    reviewVirtualCardRef,
    handleCloseReviewVirtualCardModal,
    confirmPaymentToggle,
    updateToggle,
    handle_clear_state,
    handle_submit_request,
    fundCardRef,
    amount,
  } = cards_model();
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        handlePress={handle_clear_state}
        loaderText={"Transaction in progress....."}
      >
        {children}
        <Physical_Card_Modal ref={physicalCardModalRef} />
      </Auth_Loader_Error_Wrapper>

      <Fund_Card_Review_Screen_Modal
        params={{}}
        inputValue={amount}
        balance={2}
        reviewScreenModal={fundCardRef}
        handlePayout={() => {}}
        reward={2}
      />

      <Review_Card_Request_Modal
        reviewVirtualCardRef={reviewVirtualCardRef}
        onDismiss={handleCloseReviewVirtualCardModal}
        confirmPaymentToggle={confirmPaymentToggle}
        updateToggle={updateToggle}
      ></Review_Card_Request_Modal>
    </Fragment>
  );
};

export default Card_First_View_Modal;
