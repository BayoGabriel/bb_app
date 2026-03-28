import { use_profile_document_verification_mutation } from '@/api/services/dashboard_services/profile_services/profile_personal_verification_services/profile_document_verification_service';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Profile_Document_State_Handler } from '@/contexts/dashboard_context/profile_document_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { profile_document_verification_extention_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';

const profile_document_extention_verification_modal = () => {
  const { NIN, IDNumber, typeOfID } = app_screen_extra_context_data();

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderMessage,
    loaderMessage,
  } = use_Global_State_Modal_Handler();

  const { successModalRef, photoModalRef } = use_Success_Context_Handler();

  const { imagePicked, setImagePicked, openModal, setOpenModal } =
    use_Profile_Document_State_Handler();

  // Mutation for API call
  const mutation = use_profile_document_verification_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    setLoaderMessage
  );

  // Form submission handler
  const onDocumentValidate = (
    data: profile_document_verification_extention_type
  ) => {
    const { NIN, IDNumber, typeOfID } = data;

    mutation.mutate({ NIN, IDNumber, typeOfID });
  };

  // Wrapper for form submission

  const handleFormSubmit = () => {
    onDocumentValidate({ NIN, IDNumber, typeOfID });
  };

  const handleFormSubmitAdvanced = async () => {
    await setLoaderMessage('Verifying your document...');

    loaderRef.current?.expand();

    onDocumentValidate({ NIN, IDNumber, typeOfID });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      handleFormSubmit,
      handleFormSubmitAdvanced,
      mutation,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      photoModalRef,
      imagePicked,
      setImagePicked,
      openModal,
      setOpenModal,
      loaderMessage,
    }),
    [
      mutation.isPending,
      status.description,
      imagePicked,
      loaderMessage,
      loaderRef.current,
    ]
  );
};

export default profile_document_extention_verification_modal;
