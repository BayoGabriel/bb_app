import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { selfie_camera_view_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import { CameraView } from 'expo-camera';
import React, { forwardRef } from 'react';
import ProfileSelfieCapture from './Profile_Selfie_Capture';

const Profile_Selfie_Camera_View = forwardRef<any, selfie_camera_view_props>(
  (
    { facing, faceDetector, faceData, setFaceDetector, handleTakePics, style },
    ref
  ) => {
    return (
      <CameraView
        facing={facing}
        style={[profile_selfie_styles.camera, style]}
        ref={ref}
        collapsable={faceDetector === 'detect'}
        autofocus={faceDetector === 'detect' ? 'on' : 'off'}
        focusable={faceDetector === 'detect'}
      >
        <ProfileSelfieCapture
          onClose={() => setFaceDetector('')}
          handleTakePics={handleTakePics}
          faceDetector={faceDetector}
          faceData={faceData}
        />
      </CameraView>
    );
  }
);

export default Profile_Selfie_Camera_View;
