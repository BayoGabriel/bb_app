import Image_Upload_Container from '@/components/widget/Image_Upload_Container';
import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { id_image_upload_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Text, View } from 'react-native';

const Profile_Document_ID_Image_Upload: React.FC<id_image_upload_props> = ({
  imagePicked,
  onUploadPress,
}) => {
  return (
    <View style={document_verification_styles.uploadWrapper}>
      <Text style={document_verification_styles.uploadText}>
        Upload image of ID
      </Text>

      <Image_Upload_Container
        subText="PNG, JPG  (max. 1MB)"
        hasSubText={true}
        uploadIconAndTextContainer={{ backgroundColor: '#fff' }}
        containerWrapper={[
          document_verification_styles.containerWrapper,
          // document_verification_styles.containerWrapperColor,
        ]}
        title="Upload ID Document"
        onPress={onUploadPress}
        image={imagePicked}
      />
    </View>
  );
};

export default Profile_Document_ID_Image_Upload;
