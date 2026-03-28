import { use_profile_business_document_upload_file_mutation } from '@/api/services/dashboard_services/profile_services/profile_business_verification_services/profile_business_document_upload_services';
import { use_Profile_Document_State_Handler } from '@/contexts/dashboard_context/profile_document_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  document_pick_image,
  document_request_media_permissions,
} from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/profile_document_image_helper_functions';
import { handleFileUpload } from '@/helper_functions/general_helper_function/get_face_data_view';
import { useEffect, useMemo } from 'react';

const profile_business_document_upload_file_modal = (
  handleFormSubmit: () => void,
  endpoint: string
) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderMessage } =
    use_Global_State_Modal_Handler();

  const { photoModalRef } = use_Success_Context_Handler();

  const { imagePicked, setImagePicked, openModal, setOpenModal } =
    use_Profile_Document_State_Handler();

  const handleImagePicked = (uri: string) => {
    setImagePicked(uri);

    photoModalRef.current?.close();

    setOpenModal(true);
  };

  const openCamera = () => document_pick_image('camera', handleImagePicked);

  const selectPhoto = () => document_pick_image('gallery', handleImagePicked);

  // Mutation for API call
  const mutation = use_profile_business_document_upload_file_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    endpoint,
    handleFormSubmit
  );

  // Form submission handler
  const onValidateDocumentImageUpload = (data: any) => {
    mutation.mutate(data);
  };

  useEffect(() => {
    document_request_media_permissions();
  }, []);

  const handleUploadId = async () => {
    const formData = handleFileUpload(loaderRef, imagePicked);

    onValidateDocumentImageUpload(formData);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      mutation,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      photoModalRef,
      openCamera,
      selectPhoto,
      handleUploadId,
      openModal,
      setOpenModal,
      imagePicked,
      loaderMessage,
    }),
    [mutation.isPending, status.description, openModal, loaderMessage]
  );
};

export default profile_business_document_upload_file_modal;
