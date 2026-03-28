import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { profile_document_verification_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Profile_Document_Government_ID_Selector from './profile_document_government_id_selector';

const Profile_Document_Major_Screen: React.FC<
  profile_document_verification_props
> = ({ selectedId, control, onOpenModal }) => {
  return (
    <View style={document_verification_styles.container}>
      <Profile_Document_Government_ID_Selector
        selectedId={selectedId}
        control={control}
        onOpenModal={onOpenModal}
      />
    </View>
  );
};

export default Profile_Document_Major_Screen;
