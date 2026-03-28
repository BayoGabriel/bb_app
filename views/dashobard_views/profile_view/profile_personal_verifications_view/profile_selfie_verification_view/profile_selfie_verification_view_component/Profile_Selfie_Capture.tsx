import App_Bar from '@/components/shared/App_Bar';
import getFaceDataView from '@/helper_functions/general_helper_function/get_face_data_view';
import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { selfie_capture_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

const Profile_Selfie_Capture: React.FC<selfie_capture_props> = ({
  title = 'Take Selfie',
  onClose,
  handleTakePics,
  faceDetector,
  faceData,
}) => {
  const { width } = useWindowDimensions();

  return (
    <View style={profile_selfie_styles.mainContainerWrapper}>
      <View style={profile_selfie_styles.overlay}>
        <View
          style={[
            profile_selfie_styles.transparentCircle,
            { width: 250, height: 250, borderRadius: 125 },
          ]}
        />
      </View>

      <App_Bar
        title={title}
        leadingIcon
        hideTrailing={false}
        closing={true}
        onPress={onClose}
      />

      {getFaceDataView(faceDetector, faceData)}

      <View style={[profile_selfie_styles.buttonWrapper, { width }]}>
        <Pressable onPress={handleTakePics}>
          <View style={profile_selfie_styles.buttonWrapperIndicator} />
        </Pressable>
      </View>
    </View>
  );
};

export default Profile_Selfie_Capture;
