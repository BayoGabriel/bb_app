import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { in_app_lock_screen_styles } from '@/styles/components_styles/modal_styles/in_app_lock_screen_styles';
import { in_app_lock_screen_props } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import In_App_Lock_Screen_Modal_Build from '../modal_builder/In_App_Lock_Screen_Modal_Build';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const In_App_Lock_Screen_Modal = ({
  inAppRef,
  onDismiss,
  modalheight = '40%',
  pin,
  setPin,
  authenticate,
  biometric,
}: in_app_lock_screen_props) => {
  return (
    <Fragment>
      <Fragment>
        <Slide_From_Down_Modal
          ref={inAppRef}
          onDismiss={onDismiss}
          size={[modalheight]}
          indicator_slide={'close'}
          enableDynamicSizing={false}
          modalStyle={
            amount_bills_review_modal_builder_styles.modal_wrapper_content
          }
          backgroundStyle={
            amount_bills_review_modal_builder_styles.modal_wrapper
          }
          containerStyle={in_app_lock_screen_styles.container_nation}
        >
          <In_App_Lock_Screen_Modal_Build
            pin={pin}
            setPin={setPin}
            authenticate={authenticate}
            biometric={biometric}
          />
        </Slide_From_Down_Modal>
      </Fragment>
    </Fragment>
  );
};

export default In_App_Lock_Screen_Modal;
