import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { beneficiary_modal_builder_props } from '@/types/components_types/modal_type';
import React from 'react';
import Beneficiary_Modal_Builder from '../modal_builder/Beneficiary_Modal_Builder';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Beneficiary_Modal: React.FC<beneficiary_modal_builder_props> = ({
  benficiaryRef,
  onDismiss,
  icon,
  accountName,
  accountDetails,
  toggleEnabled = false,
  onToggleChange,
  onCancel,
  onConfirm,
  loader,
  showTextImage,
}) => {
  return (
    <Slide_From_Down_Modal
      ref={benficiaryRef}
      size={['35%']}
      indicator_slide="close"
      onDismiss={onDismiss}
      modalStyle={
        amount_bills_review_modal_builder_styles.modal_wrapper_content
      }
      backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
      containerStyle={
        amount_bills_review_modal_builder_styles.ComponentExpressStyle
      }
    >
      <Beneficiary_Modal_Builder
        icon={icon}
        accountName={accountName}
        accountDetails={accountDetails}
        toggleEnabled={toggleEnabled}
        onToggleChange={onToggleChange}
        onCancel={onCancel}
        onConfirm={onConfirm}
        loader={loader}
        showTextImage={showTextImage}
      />
    </Slide_From_Down_Modal>
  );
};

export default Beneficiary_Modal;
