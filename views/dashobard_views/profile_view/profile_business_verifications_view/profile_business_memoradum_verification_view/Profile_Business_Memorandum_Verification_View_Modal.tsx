import profile_business_upgrade_model from '@/api/models/dashboard_model/profile_model/profile_business_upgrade_model';
import profile_business_cert_document_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_cert_document_model';
import profile_business_document_upload_file_modal from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_document_upload_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Successful_Full_Modal from '@/components/modals/App_Successful_Full_Modal';
import Custom_Selction_Modal from '@/components/modals/Custom_Selection_Modal';
import { COLORS } from '@/constants/Colors';
import { Photo_Array } from '@/constants/data/general_data/id_selection_type';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Business_Memorandum_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const {
    handleFormSubmit,
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    loaderMessage,
    companyId,
  } = profile_business_cert_document_model();

  const { openCamera, selectPhoto, photoModalRef } =
    profile_business_document_upload_file_modal(
      handleFormSubmit,
      `/upload/company/memart/${companyId}`
    );

  const { handleUpgradeBusiness } = profile_business_upgrade_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={loaderMessage || 'Verifying your document...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <App_Successful_Full_Modal
        ref={successModalRef}
        title={'Under Review'}
        text={
          'Your business address proof is under review. We’ll notify you once it’s verified.'
        }
        buttonText={'Done'}
        showSubButton={false}
        buttonPress={async () => handleUpgradeBusiness()}
        titleColorButton={COLORS.white}
      />

      <Custom_Selction_Modal
        onPress={() => {}}
        ref={photoModalRef}
        title="Select Photo type"
        data={Photo_Array}
        image={false}
        function_icon={true}
        ComponentStyle={'22%'}
        HandleItems={(details) => {
          setTimeout(async () => {
            if (details?.title?.toLowerCase() === 'take photo') {
              openCamera();
            } else {
              selectPhoto();
            }
          }, 100);

          photoModalRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Profile_Business_Memorandum_Verification_View_Modal;
