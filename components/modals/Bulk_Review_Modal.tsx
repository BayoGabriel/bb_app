import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { bulks_review_modal_build_type } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import Bulk_Transfer_Modal_Builder from '../modal_builder/Bulk_Transfer_Modal_Builder';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Bulk_Review_Modal = ({
  reviewModalRef,
  onPress,
  buttonDisable,
  buttonLoading,
  image,
  bills,
  amount_value,
  amount,
  icon,
  onDismiss,
  reviewState,
  totalAmount,
}: bulks_review_modal_build_type) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={reviewModalRef}
        onDismiss={onDismiss}
        size={['80%']}
        indicator_slide={'close'}
        enableOverDrag={true}
        enableDynamicSizing={false}
        enablePanDownToClose={true}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={amount_bills_review_modal_builder_styles.ComponentStyle}
      >
        <Bulk_Transfer_Modal_Builder
          reviewState={reviewState}
          onPress={onPress}
          buttonDisable={buttonDisable}
          buttonLoading={buttonLoading}
          fundsChecker={true}
          mediumFundsChecker={false}
          image={image}
          bills={bills}
          amount_value={amount_value}
          amount={amount}
          icon={icon}
          currency={'₦'}
          btnTitle="Send Bulk Payment"
          totalAmount={totalAmount}
        />
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Bulk_Review_Modal;
