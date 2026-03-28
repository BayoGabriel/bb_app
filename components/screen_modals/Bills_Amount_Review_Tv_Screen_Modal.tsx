import { bills_amount_review_screen_modal_props } from '@/types/components_types/screen_modal';
import React, { Fragment } from 'react';
import Amount_Bills_Review_Modal from '../modals/Amount_Bills_Review_Modal';
import { Tv_Icon_Loader } from '../ui/TvIconLoader';

const Bills_Tv_Review_Screen_Modal = ({
  params,
  inputValue,
  balance,
  reviewScreenModal,
  handlePayout,
  reward,
  inputedNumber,
}: bills_amount_review_screen_modal_props) => {
  return (
    <Fragment>
      <Amount_Bills_Review_Modal
        billsRef={reviewScreenModal}
        ComponentStyle={'70%'}
        onPress={handlePayout}
        fundsChecker={true}
        image={params.image_state}
        bills={true}
        icon={<Tv_Icon_Loader intialValue={params.image_state} />}
        amount_value={Number(balance) > Number(inputValue)}
        amount={balance}
        currency={params?.symbol || '₦'}
        reviewState={[
          {
            title: 'Transaction Category',
            state: params?.title?.toUpperCase(),
            num: false,
          },
          {
            title: 'Amount',
            state: -Number(inputValue),
            num: true,
          },
          {
            title: 'Smart Card Number',
            state: inputedNumber?.toString(),
            num: false,
          },
          {
            title: 'Fees',
            state: -Number(
              (Number(inputValue) *
                Number(
                  params?.convinience_fee === '0 %'
                    ? params?.convinience_fee?.split(' ')[0]
                    : params?.convinience_fee === 'N0'
                      ? params?.convinience_fee[1]
                      : 0,
                )) /
                100,
            ),
            num: true,
          },
          {
            title: 'Cashback Bonus',
            state: +Number(reward),
            num: true,
          },
        ]}
      />
    </Fragment>
  );
};

export default Bills_Tv_Review_Screen_Modal;
