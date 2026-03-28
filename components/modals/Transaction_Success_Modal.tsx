import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { transaction_modal_style_builder } from '@/styles/components_styles/modal_builder_styles/transaction_modal_style_builder_styles';
import { transact_success_interface } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import Transaction_Success_Modal_Builder from '../modal_builder/Transaction_Success_Modal_Builder';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Transaction_Success_Modal = ({
  amount,
  onPress,
  symbol,
  modalheight = '40%',
  icon,
  descriptionText,
  hasTitle,
  title,
  rightButton,
  successModalRef,
  onDismiss,
  Cancel_Modal_On_Press,
}: transact_success_interface) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={successModalRef}
        onDismiss={onDismiss}
        size={[modalheight]}
        indicator_slide={'none'}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={transaction_modal_style_builder.container}
      >
        <Transaction_Success_Modal_Builder
          successModalRef={successModalRef}
          amount={amount}
          onPress={onPress}
          Cancel_Modal_On_Press={Cancel_Modal_On_Press}
          symbol={symbol}
          modalheight={modalheight}
          icon={icon}
          descriptionText={descriptionText}
          hasTitle={hasTitle}
          title={title}
          rightButton={rightButton}
        />
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Transaction_Success_Modal;
