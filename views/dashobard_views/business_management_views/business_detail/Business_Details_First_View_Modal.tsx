import business_details_management_model from '@/api/models/dashboard_model/business_management/business_details_management_model';
import company_upload_profile_modal from '@/api/models/dashboard_model/profile_model/company_upload_profile_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Custom_Selction_Modal from '@/components/modals/Custom_Selection_Modal';
import { photo_array } from '@/constants/data/dashboard_data/profile_data';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment, useCallback } from 'react';

const Business_Details_First_View_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef, photoModalRef } =
    business_details_management_model();

  const { openCamera, selectPhoto } = company_upload_profile_modal();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Custom_Selction_Modal
        ref={photoModalRef}
        title={'Select Photo type'}
        data={photo_array}
        ComponentStyle={'24%'}
        HandleItems={useCallback((details) => {
          console.log(details, 'details_____details');
          setTimeout(async () => {
            if (details?.title?.toLowerCase() === 'take photo') {
              openCamera();
            } else {
              selectPhoto();
            }
          }, 100);

          photoModalRef.current?.close();
        }, [])}
      />
    </Fragment>
  );
};

export default Business_Details_First_View_Modal;
