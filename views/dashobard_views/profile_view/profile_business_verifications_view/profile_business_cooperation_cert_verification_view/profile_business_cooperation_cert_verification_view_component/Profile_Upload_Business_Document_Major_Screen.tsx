import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { profile_document_verification_extra_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Profile_Document_ID_Image_Upload from '../../../profile_view_components/Profile_Document_ID_Image_Upload';

const Profile_Upload_Business_Document_Major_Screen: React.FC<
  profile_document_verification_extra_props
> = ({ imagePicked, onUploadPress }) => {
  return (
    <Fragment>
      <View style={document_verification_styles.container}>
        <Profile_Document_ID_Image_Upload
          imagePicked={imagePicked}
          onUploadPress={onUploadPress}
        />
      </View>
    </Fragment>
  );
};

export default Profile_Upload_Business_Document_Major_Screen;
