import { contact_modal_props } from '@/types/components_types/modal_type';
import React from 'react';
import Contact_List_View from '../shared/Contact_List_View';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

/**
 * Reusable ContactModal Component.
 *
 * @param {React.RefObject<BottomSheetModal>} contactModalRef - Reference to the contact modal.
 * @param {Array} contacts - Array of contacts to display in the modal.
 * @param {Function} collectUserDetails - Function to set the contact details.
 */
const Contact_List_General_Modal = ({
  contactModalRef,
  contacts,
  collectUserDetails,
  onDismiss,
  isLoading,
}: contact_modal_props) => {
  return (
    <Slide_From_Down_Modal
      ref={contactModalRef}
      onDismiss={onDismiss}
      size={['100%']}
      indicator_slide={'none'}
    >
      <Contact_List_View
        contactModalRef={contactModalRef}
        contactList={contacts}
        collectUserDetails={collectUserDetails}
        isLoading={isLoading}
      />
    </Slide_From_Down_Modal>
  );
};

export default Contact_List_General_Modal;
