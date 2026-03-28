import profile_document_extention_verification_modal from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_document_extention_verification_model';
import profile_document_upload_file_modal from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_upload_verification_model';
import { app_screen_extra_context_data } from '@/contexts/context';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import Profile_Selfie_Comfirm_Type from '@/layouts/Profile_Selfie_Comfirm_Type';
import React, { Fragment } from 'react';
import { useWindowDimensions } from 'react-native';
import Profile_Document_Upload_ID_Verification_Preview from './profile_upload_verification_view_component/Profile_Document_Upload_ID_Verification_Preview';
import Profile_Upload_Document_Major_Screen from './profile_upload_verification_view_component/Profile_Upload_Document_Major_Screen';

const Profile_Upload_Verification_View_Screen = () => {
  const { DocumentImage, NIN, IDNumber, typeOfID } =
    app_screen_extra_context_data();

  const { photoModalRef, imagePicked, handleFormSubmitAdvanced } =
    profile_document_extention_verification_modal();

  const { handleUploadId, openModal, setOpenModal } =
    profile_document_upload_file_modal();

  const { height } = useWindowDimensions();

  return (
    <Fragment>
      {openModal ? (
        <Profile_Selfie_Comfirm_Type
          navTitle="Confirm Document"
          disable={false}
          onCancel={() => setOpenModal(false)}
          onContinue={DocumentImage ? handleFormSubmitAdvanced : handleUploadId}
          cancelTitle={'Retake'}
          height={height}
          extraComponent={
            <Profile_Document_Upload_ID_Verification_Preview
              imageUri={imagePicked}
              NIN={NIN}
              typeOfID={typeOfID}
              IDNumber={IDNumber}
            />
          }
        />
      ) : (
        <Profile_Description_Wrapper
          navTitle="Upload Documents"
          buttonTitle="Continue"
          title="Upload document ID"
          content="Please upload the selected document ID image for verification."
          hasButton={false}
          children={
            <Profile_Upload_Document_Major_Screen
              imagePicked={imagePicked}
              onUploadPress={() => {
                photoModalRef.current?.expand();
              }}
            />
          }
        />
      )}
    </Fragment>
  );
};

export default Profile_Upload_Verification_View_Screen;
