import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { id_verification_preview_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Image, View } from 'react-native';
import Profile_Document_Upload_ID_Preview from './Profile_Document_Upload_ID_Preview';

const Profile_Document_Upload_ID_Verification_Preview: React.FC<
  id_verification_preview_props
> = ({ imageUri, NIN, typeOfID, IDNumber }) => {
  return (
    <View style={document_verification_styles.container}>
      <Image
        source={{ uri: imageUri }}
        style={document_verification_styles.pic}
      />
      <Profile_Document_Upload_ID_Preview
        NIN={NIN}
        typeOfID={typeOfID}
        IDNumber={IDNumber}
      />
    </View>
  );
};

export default Profile_Document_Upload_ID_Verification_Preview;
