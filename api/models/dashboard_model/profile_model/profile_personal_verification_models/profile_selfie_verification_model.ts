import { use_profile_selfie_verification_mutation } from '@/api/services/dashboard_services/profile_services/profile_personal_verification_services/profile_selfie_verification_services';
import { use_Profile_Selfie_Context_Handler } from '@/contexts/dashboard_context/profile_selfie_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { handleFileUpload } from '@/helper_functions/general_helper_function/get_face_data_view';
import { useMemo } from 'react';

const profile_selfie_verification_model = () => {
  const { successModalRef, cameraRef } = use_Success_Context_Handler();

  const {
    faceDetector,
    setFaceDatector,
    savePictView,
    setSavePicView,
    faceData,
  } = use_Profile_Selfie_Context_Handler();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  // Mutation for API call
  const mutation = use_profile_selfie_verification_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
  );

  // Form submission handler
  const onValidateSelfieVerification = async (data: any) => {
    mutation.mutate(data);
  };

  const handleTakePics = async () => {
    // if (faceData.length > 0) {
    const photo = await cameraRef?.current.takePictureAsync({
      quality: 0,
      base64: true,
      skipProcessing: true,
    });

    await analyzeBackgroundColor(photo.uri);
    // }
  };

  const analyzeBackgroundColor = async (uri: any) => {
    setSavePicView(uri);
    setFaceDatector('comfirm');
  };

  const handleUploadId = async () => {
    const formData = handleFileUpload(loaderRef, savePictView);

    onValidateSelfieVerification(formData);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      cameraRef,
      onValidateSelfieVerification,
      faceDetector,
      setFaceDatector,
      savePictView,
      setSavePicView,
      handleTakePics,
      faceData,
      mutation,
      handleUploadId,
    }),
    [mutation.isPending, status.description, faceDetector, handleUploadId],
  );
};

export default profile_selfie_verification_model;
