import profile_selfie_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_selfie_verification_model';
import { handleCameraPermission } from '@/helper_functions/general_helper_function/get_face_data_view';
import React, { Fragment } from 'react';
import { useWindowDimensions } from 'react-native';
import Profile_Selfie_Camera_View from './profile_selfie_verification_view_component/Profile_Selfie_Camera_Views';
import Profile_Selfie_Confirmation from './profile_selfie_verification_view_component/Profile_Selfie_Confirmation';
import Profile_Selfie_Container from './profile_selfie_verification_view_component/Profile_Selfie_Container';

const Profile_Selfie_Verification_View_Screen = () => {
  const {
    cameraRef,
    faceDetector,
    faceData,
    setFaceDatector,
    handleTakePics,
    mutation,
    handleUploadId,
    savePictView,
  } = profile_selfie_verification_model();

  const { height } = useWindowDimensions();

  return (
    <Fragment>
      {faceDetector === 'detect' ? (
        <Profile_Selfie_Camera_View
          ref={cameraRef}
          facing="front"
          faceDetector={faceDetector}
          faceData={faceData}
          setFaceDetector={setFaceDatector}
          handleTakePics={handleTakePics}
        />
      ) : faceDetector === 'comfirm' ? (
        <Profile_Selfie_Confirmation
          disable={mutation.isPending}
          onCancel={() => setFaceDatector('detect')}
          onContinue={handleUploadId}
          height={height} // Example height
          imageUri={savePictView}
        />
      ) : (
        <Profile_Selfie_Container
          isLoading={false}
          onPress={() => handleCameraPermission(setFaceDatector)}
        />
      )}
    </Fragment>
  );
};

export default Profile_Selfie_Verification_View_Screen;
