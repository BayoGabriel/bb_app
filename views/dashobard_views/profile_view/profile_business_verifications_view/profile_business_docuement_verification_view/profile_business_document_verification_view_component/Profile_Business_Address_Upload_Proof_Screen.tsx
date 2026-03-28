import Label_Input_Selector from '@/components/ui/inputs/LabelInputSelector';
import { upload_document_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/upload_document_styles';
import { business_proof_uploader_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Profile_Document_ID_Image_Upload from '../../../profile_view_components/Profile_Document_ID_Image_Upload';

const Profile_Business_Address_Up_Loader_Proof_Screen: React.FC<
  business_proof_uploader_props
> = ({
  label = 'Business Proof',
  placeholder = 'Select utility bill',
  selectedId,
  onDocumentPress,
  imagePicked,
  onUploadPress,
}) => {
  return (
    <View style={upload_document_styles.container}>
      <Label_Input_Selector
        label={label}
        value={selectedId?.title}
        placeholder={placeholder}
        setShowModal={onDocumentPress}
      />

      <Profile_Document_ID_Image_Upload
        imagePicked={imagePicked}
        onUploadPress={onUploadPress}
      />
    </View>
  );
};

export default Profile_Business_Address_Up_Loader_Proof_Screen;
