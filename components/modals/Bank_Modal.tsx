import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { bank_data_list_modal_build_props } from '@/types/dashboard_types/bank_type';
import React from 'react';
import Bank_Data_List_Modal_Build from '../modal_builder/Banks_Data_List_Modal_Build';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Bank_Modal = ({
  title = 'Select Bank',
  data,
  modalRef,
  onSelect,
  placeholder = 'Enter name, Account number',
}: bank_data_list_modal_build_props) => {
  return (
    <Slide_From_Down_Modal
      ref={modalRef}
      size={['80%']}
      indicator_slide="close"
      enableDynamicSizing={false}
      enableOverDrag={false}
      modalStyle={
        amount_bills_review_modal_builder_styles.modal_wrapper_content
      }
      backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
      containerStyle={[
        amount_bills_review_modal_builder_styles.ComponentStyle,
        { paddingBottom: 100 },
      ]}
    >
      <Bank_Data_List_Modal_Build
        title={title}
        data={data}
        onSelect={onSelect}
        modalRef={modalRef}
        placeholder={placeholder}
      />
    </Slide_From_Down_Modal>
  );
};

export default Bank_Modal;
