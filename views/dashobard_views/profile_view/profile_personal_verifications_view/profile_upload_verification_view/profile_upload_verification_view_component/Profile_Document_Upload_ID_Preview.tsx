import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { profile_document_verification_extention_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Text, View } from 'react-native';

const Profile_Document_Upload_ID_Preview: React.FC<
  profile_document_verification_extention_type
> = ({ NIN, typeOfID, IDNumber }) => {
  return (
    <View style={document_verification_styles.preveiwComponent}>
      {/* NIN */}
      <Text style={document_verification_styles.preveiwComponentOneText}>
        <Text style={document_verification_styles.preveiwComponentOneTextOne}>
          NIN:{' '}
        </Text>
        <Text style={document_verification_styles.preveiwComponentOneTextTwo}>
          {NIN}
        </Text>
      </Text>

      {/* ID Number */}
      <Text style={document_verification_styles.preveiwComponentOneText}>
        <Text style={document_verification_styles.preveiwComponentOneTextOne}>
          {typeOfID?.toUpperCase()}:{' '}
        </Text>
        <Text style={document_verification_styles.preveiwComponentOneTextTwo}>
          {IDNumber}
        </Text>
      </Text>
    </View>
  );
};

export default Profile_Document_Upload_ID_Preview;
