import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import Profile_Selfie_Comfirm_Type from '@/layouts/Profile_Selfie_Comfirm_Type';
import { profile_document_data_upload_component_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React, { Fragment } from 'react';
import { useWindowDimensions } from 'react-native';

const Profile_Document_Data_Upload_Component: React.FC<
  profile_document_data_upload_component_props
> = ({
  openModal,
  setOpenModal,
  handleUploadId,
  navTitle,
  title,
  content,
  top_component,
  lower_component,
}) => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      {openModal ? (
        <Profile_Selfie_Comfirm_Type
          navTitle="Confirm Document"
          disable={false}
          onCancel={() => setOpenModal(false)}
          onContinue={handleUploadId}
          cancelTitle={'Retake'}
          height={height}
          extraComponent={top_component}
        />
      ) : (
        <Profile_Description_Wrapper
          navTitle={navTitle}
          buttonTitle="Continue"
          title={title}
          content={content}
          hasButton={false}
          children={lower_component}
        />
      )}
    </Fragment>
  );
};

export default Profile_Document_Data_Upload_Component;
