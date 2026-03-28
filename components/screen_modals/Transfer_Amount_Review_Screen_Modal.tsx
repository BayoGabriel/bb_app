import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { bills_amount_review_screen_modal_props } from '@/types/components_types/screen_modal';
import React, { Fragment } from 'react';
import Amount_Bills_Review_Modal from '../modals/Amount_Bills_Review_Modal';
import { Bank_Loader_Icon } from '../ui/labels/Bank_Icon_Loader';
import { Verify_Bold_Icon } from '../widget/Verify_Bold_Icon';

const Transfer_Amount_Review_Screen_Modal = ({
  params,
  inputValue,
  balance,
  reviewScreenModal,
  handlePayout,
  isBold,
  bankName,
  logoImage,
  imageExtension,
}: bills_amount_review_screen_modal_props) => {
  const { title } = params;
  return (
    <Fragment>
      <Amount_Bills_Review_Modal
        billsRef={reviewScreenModal}
        ComponentStyle={'70%'}
        onPress={handlePayout}
        fundsChecker={true}
        image={params.image_state}
        bills={true}
        icon={
          !isBold ? (
            <Bank_Loader_Icon
              intialValue={bankName || 'ALAT by WEMA'}
              image={logoImage}
              flagIcon={set_amount_styles.topBankIconStyle}
            />
          ) : (
            <Verify_Bold_Icon
              image={imageExtension}
              styles={set_amount_styles.topBankIconStyle}
            />
          )
        }
        amount_value={Number(balance) > Number(inputValue)}
        amount={balance}
        currency={params?.symbol}
        reviewState={[
          {
            title: 'Transaction Category',
            state: title?.toUpperCase(),
            num: false,
          },
          {
            title: 'Amount',
            state: -Number(inputValue),
            num: true,
            red: true,
            green: false,
          },
          {
            title: 'Receiver’s name',
            state: params?.receiverName?.toString(),
            num: false,
          },
          {
            title: 'Account Number',
            state: params?.inputedNumber?.toString(),
            num: false,
          },
          {
            title: 'Fees',
            state: `-${params?.convinience_fee}`,
            num: true,
          },
        ]}
      />
    </Fragment>
  );
};

export default Transfer_Amount_Review_Screen_Modal;
