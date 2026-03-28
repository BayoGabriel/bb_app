import profile_business_address_document_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_address_document_verification_model';
import profile_business_document_upload_file_modal from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_document_upload_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Successful_Full_Modal from '@/components/modals/App_Successful_Full_Modal';
import Custom_Selction_Modal from '@/components/modals/Custom_Selection_Modal';
import { COLORS } from '@/constants/Colors';
import {
  Photo_Array,
  UtilityDatas,
} from '@/constants/data/general_data/id_selection_type';
import close_modal_and_navigate from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/general_profile_helper_function';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Business_Document_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const {
    handleFormSubmit,
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
    DocumentmodalRef,
    setSelectedId,
    selectedId,
    companyId,
  } = profile_business_address_document_verification_model();

  const { openCamera, selectPhoto, photoModalRef } =
    profile_business_document_upload_file_modal(
      handleFormSubmit,
      `/upload/company/address/${companyId}?type=${selectedId?.title}`
    );

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Verifying your document...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <App_Successful_Full_Modal
        ref={successModalRef}
        title={'Address Proof Uploaded'}
        text={
          'Congratulations, your face Address Proof has been successfully sent for verification.'
        }
        subButtonText={'Continue to Verify Cert Document'}
        buttonText={'Complete this later'}
        showSubButton={true}
        subButtonPress={() =>
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Incorperation_Cert_Verification'
          )
        }
        buttonPress={async () =>
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/tab_screen/Profile'
          )
        }
        titleColorButton={COLORS.white}
      />

      <Custom_Selction_Modal
        ref={DocumentmodalRef}
        title="Select ID type"
        data={UtilityDatas}
        image={true}
        ComponentStyle={'33%'}
        HandleItems={(details) => {
          setSelectedId({ ...details });

          DocumentmodalRef.current?.close();
        }}
      />

      <Custom_Selction_Modal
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

export default Profile_Business_Document_Verification_View_Modal;
