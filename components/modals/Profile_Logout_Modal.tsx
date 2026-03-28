import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { profile_logout_modal_builder } from '@/styles/components_styles/modal_builder_styles/profile_logout_modal_builder';
import { profile_Logout_modal_builder_type } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import Profile_Logout_modal_builder from '../modal_builder/Profile_Logout_modal_builder';
import Slide_From_Modal_Down_Modal from './Slide_From_Modal_Down_Modal';

const Profile_Logout_Modal = ({
  logoutRef,
  onDismiss,
  handeLocalStorage,
  loaderMessage,
}: profile_Logout_modal_builder_type) => {
  return (
    <Fragment>
      <Slide_From_Modal_Down_Modal
        ref={logoutRef}
        onDismiss={onDismiss}
        size={['30%']}
        indicator_slide={'close'}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={profile_logout_modal_builder.container}
      >
        <Profile_Logout_modal_builder
          logoutRef={logoutRef}
          handeLocalStorage={handeLocalStorage}
          loaderMessage={loaderMessage}
        />
      </Slide_From_Modal_Down_Modal>
    </Fragment>
  );
};

export default Profile_Logout_Modal;
