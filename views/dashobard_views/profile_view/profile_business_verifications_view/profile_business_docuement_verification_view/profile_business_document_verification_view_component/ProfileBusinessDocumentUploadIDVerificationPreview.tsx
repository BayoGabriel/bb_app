import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { profile_business_document_uploadID_verification_preview_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Image, View } from 'react-native';

const Profile_Business_Document_UploadID_Verification_Preview: React.FC<
  profile_business_document_uploadID_verification_preview_props
> = ({ imageUri, typeOfID }) => {
  return (
    <View style={document_verification_styles.container}>
      <Image
        source={{ uri: imageUri }}
        style={document_verification_styles.pic}
      />
    </View>
  );
};

export default Profile_Business_Document_UploadID_Verification_Preview;
