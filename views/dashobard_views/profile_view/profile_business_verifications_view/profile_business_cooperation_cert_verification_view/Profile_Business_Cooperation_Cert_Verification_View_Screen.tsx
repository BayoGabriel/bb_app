import profile_business_cert_document_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_cert_document_model';
import profile_business_document_upload_file_modal from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_document_upload_model';
import Profile_Document_Data_Upload_Component from '@/components/layouts/Profile_Document_Upload_Data_Component';
import React, { Fragment } from 'react';
import Profile_Document_ID_Image_Upload from '../../profile_view_components/Profile_Document_ID_Image_Upload';
import Profile_Business_Document_UploadID_Verification_Preview from '../profile_business_docuement_verification_view/profile_business_document_verification_view_component/ProfileBusinessDocumentUploadIDVerificationPreview';

const Profile_Business_Cooperation_Cert_Verification_View_Screen = () => {
  const { handleFormSubmit, companyId } =
    profile_business_cert_document_model();

  const {
    photoModalRef,
    imagePicked,
    handleUploadId,
    openModal,
    setOpenModal,
  } = profile_business_document_upload_file_modal(
    handleFormSubmit,
    `/upload/company/certificate/${companyId}`
  );
  return (
    <Fragment>
      <Profile_Document_Data_Upload_Component
        setOpenModal={setOpenModal}
        openModal={openModal}
        handleUploadId={handleUploadId}
        imagePicked={imagePicked}
        photoModalRef={photoModalRef}
        navTitle={'Document Verification'}
        title={'Incorporation Certificate'}
        content={
          'Upload your company’s incorporation certificate issued by the Corporate Affairs Commission (CAC) or an equivalent regulatory body.'
        }
        top_component={
          <Profile_Business_Document_UploadID_Verification_Preview
            imageUri={imagePicked}
            //   typeOfID={typeOfID}
          />
        }
        lower_component={
          <Profile_Document_ID_Image_Upload
            imagePicked={imagePicked}
            onUploadPress={() => {
              photoModalRef.current?.expand();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_Business_Cooperation_Cert_Verification_View_Screen;
