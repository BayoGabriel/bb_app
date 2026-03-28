import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { delete_modal_props } from '@/types/components_types/modal_type';
import BottomSheet from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import Refund_Modal_Content from './Refund_Modal_Content';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Refund_Modal = forwardRef<BottomSheet, delete_modal_props>(
  ({ closeDeleteModal, onPress, description, title }, ref) => {
    return (
      <Slide_From_Down_Modal
        ref={ref}
        size={['35%']}
        indicator_slide="close"
        modalStyle={{
          alignSelf: 'center',
          width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 15,
        }}
        containerStyle={
          amount_bills_review_modal_builder_styles.ComponentExpressStyle
        }
      >
        <Refund_Modal_Content
          closeDeleteModal={closeDeleteModal}
          onPress={onPress}
          description={description}
          title={title}
        />
      </Slide_From_Down_Modal>
    );
  }
);

export default Refund_Modal;
