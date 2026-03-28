import { bills_amount_data_review_screen_modal_props } from '@/types/components_types/screen_modal';
import React, { Fragment } from 'react';
import Amount_Bills_Data_Review_Modal from '../modals/Amount_Bills_Data_Review_Modal';
import { Network_Loader_Icons } from '../ui/Network_Icon_Loader';

const Bills_Data_Amount_Review_Screen_Modal = ({
  params,
  inputValue,
  balance,
  reviewScreenModal,
  handlePayout,
  reward,
  userData,
  dataDiscount,
  setApproveDiscount,
  approveDiscount,
  refetch,
  isRefetching,
  dataDiscountRemaining,
  phone_number,
}: bills_amount_data_review_screen_modal_props) => {
  return (
    <Fragment>
      <Amount_Bills_Data_Review_Modal
        billsRef={reviewScreenModal}
        onPress={handlePayout}
        fundsChecker={true}
        refetch={refetch}
        isRefetching={isRefetching}
        dataDiscountPercent={dataDiscount?.discountPercent}
        billsType={true}
        //   justAmount={justAmount}
        icon={<Network_Loader_Icons intialValue={params?.image_state} />}
        setDiscount={setApproveDiscount}
        onDismiss={() => {
          setApproveDiscount(false);
        }}
        discount={approveDiscount}
        discountDetails={dataDiscountRemaining}
        dataAmount={
          Number(dataDiscount?.maxAmount) >= Number(inputValue) ? true : false
        }
        amount_value={Number(balance) > Number(inputValue) ? true : false}
        symbol={'₦'}
        currency={'₦'}
        amountDetails={
          approveDiscount
            ? Number(
                Number(
                  (Number(inputValue) * Number(dataDiscount?.discountPercent)) /
                    100,
                ) - inputValue,
              ).toString()
            : inputValue
        }
        subAmountDetails={inputValue}
        DiscountApply={dataDiscount?.discountPercent}
        amount={balance}
        reviewState={[
          {
            title: 'Transaction Category',
            state: params?.title?.toUpperCase(),
            num: false,
          },
          {
            title: 'Amount',
            state: `-${inputValue}`,
            num: true,
          },
          {
            title: 'Phone Number',
            state: phone_number?.toString(),
            num: false,
          },
          {
            title: 'Cashback Bonus fee',
            state: `+${reward?.toString()}`,
            num: true,
          },
        ]}
      />
    </Fragment>
  );
};

export default Bills_Data_Amount_Review_Screen_Modal;
