import { fund_card_review_screen_modal_props } from "@/types/components_types/screen_modal";
import React, { Fragment } from "react";
import Amount_Bills_Review_Modal from "../modals/Amount_Bills_Review_Modal";
import { Network_Loader_Icons } from "../ui/Network_Icon_Loader";
import { Tv_Icon_Loader } from "../ui/TvIconLoader";

const Fund_Card_Review_Screen_Modal = ({
  params,
  inputValue,
  balance,
  reviewScreenModal,
  handlePayout,
  reward,
}: fund_card_review_screen_modal_props) => {
  return (
    <Fragment>
      <Amount_Bills_Review_Modal
        billsRef={reviewScreenModal}
        ComponentStyle={"70%"}
        onPress={handlePayout}
        fundsChecker={true}
        image={params.image_state}
        bills={true}
        icon={
          params?.serviceCategory === "tv-subscription" ? (
            <Tv_Icon_Loader intialValue={params.serviceID} />
          ) : (
            <Network_Loader_Icons intialValue={params.image_state} />
          )
        }
        amount_value={Number(balance) > Number(inputValue)}
        amount={balance}
        currency={params?.symbol}
        reviewState={[
          {
            title: "Transaction Category",
            state: params?.title?.toUpperCase(),
            num: false,
          },
          {
            title: "Amount",
            state: -Number(inputValue),
            num: true,
          },
          {
            title: "Phone Number",
            state: params?.inputedNumber?.toString(),
            num: false,
          },
          {
            title: "Fees",
            state: -Number(
              (Number(inputValue) *
                Number(params?.convinience_fee?.split(" ")[0])) /
                100
            ),
            num: true,
          },
          {
            title: "Cashback Bonus",
            state: +Number(reward),
            num: true,
          },
        ]}
      />
    </Fragment>
  );
};

export default Fund_Card_Review_Screen_Modal;
