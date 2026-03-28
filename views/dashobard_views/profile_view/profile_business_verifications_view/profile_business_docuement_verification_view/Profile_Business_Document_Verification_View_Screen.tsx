import profile_business_address_document_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_address_document_verification_model';
import profile_business_document_upload_file_modal from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_document_upload_model';
import Profile_Document_Data_Upload_Component from '@/components/layouts/Profile_Document_Upload_Data_Component';
import React, { Fragment } from 'react';
import Profile_Business_Address_Up_Loader_Proof_Screen from './profile_business_document_verification_view_component/Profile_Business_Address_Upload_Proof_Screen';
import Profile_Business_Document_UploadID_Verification_Preview from './profile_business_document_verification_view_component/ProfileBusinessDocumentUploadIDVerificationPreview';

const Profile_Business_Document_Verification_View_Screen = () => {
  const { handleFormSubmit, selectedId, DocumentmodalRef, companyId } =
    profile_business_address_document_verification_model();

  const {
    photoModalRef,
    imagePicked,
    handleUploadId,
    openModal,
    setOpenModal,
  } = profile_business_document_upload_file_modal(
    handleFormSubmit,
    `/upload/company/address/${companyId}?type=${selectedId?.title}`
  );

  console.log(selectedId?.title, 'selectedId?.title');
  return (
    <Fragment>
      <Profile_Document_Data_Upload_Component
        setOpenModal={setOpenModal}
        openModal={openModal}
        handleUploadId={handleUploadId}
        imagePicked={imagePicked}
        photoModalRef={photoModalRef}
        navTitle={'Document Verification'}
        title={'Proof of your business address'}
        content={'Please upload the utility of your business location.'}
        top_component={
          <Profile_Business_Document_UploadID_Verification_Preview
            imageUri={imagePicked}
            typeOfID={selectedId?.title}
          />
        }
        lower_component={
          <Profile_Business_Address_Up_Loader_Proof_Screen
            selectedId={selectedId}
            imagePicked={imagePicked}
            onDocumentPress={() => {
              DocumentmodalRef.current?.expand();
            }}
            onUploadPress={() => {
              selectedId?.title && photoModalRef.current?.expand();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_Business_Document_Verification_View_Screen;
