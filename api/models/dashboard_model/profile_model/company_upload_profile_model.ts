import { use_upload_company_profile_mutation } from '@/api/services/dashboard_services/profile_services/messages_services/upload_company_profile_image_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Profile_Document_State_Handler } from '@/contexts/dashboard_context/profile_document_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  document_pick_image,
  document_request_media_permissions,
} from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/profile_document_image_helper_functions';
import { handleFileUpload } from '@/helper_functions/general_helper_function/get_face_data_view';
import { useEffect, useMemo } from 'react';

const company_upload_profile_modal = () => {
  const { status, setStatus, loaderRef, errorModalRef, loaderMessage } =
    use_Global_State_Modal_Handler();

  const { photoModalRef } = use_Success_Context_Handler();

  const { companyID } = app_screen_context_data();

  const { imagePicked, setImagePicked, openModal, setOpenModal } =
    use_Profile_Document_State_Handler();

  const handleImagePicked = (uri: string) => {
    // setImagePicked(uri);

    photoModalRef.current?.close();

    setTimeout(() => {
      handleUploadId(uri);
    }, 200);

    setOpenModal(true);
  };

  const openCamera = () => document_pick_image('camera', handleImagePicked);

  const selectPhoto = () => document_pick_image('gallery', handleImagePicked);

  // Mutation for API call
  const mutation = use_upload_company_profile_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID
  );

  // Form submission handler
  const onValidateDocumentImageUpload = (data: any) => {
    mutation.mutate(data);
  };

  useEffect(() => {
    document_request_media_permissions();
  }, []);

  const handleUploadId = async (uri: string) => {
    const formData = handleFileUpload(loaderRef, uri);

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
      openCamera,
      selectPhoto,
      handleUploadId,
      openModal,
      setOpenModal,
    }),
    [
      mutation.isPending,
      status.description,
      openModal,
      loaderMessage,
      loaderRef.current,
    ]
  );
};

export default company_upload_profile_modal;
