import business_management_model from '@/api/models/dashboard_model/business_management/business_management_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Business_Management_First_View_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } =
    business_management_model();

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
    </Fragment>
  );
};

export default Business_Management_First_View_Modal;
