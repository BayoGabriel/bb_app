import dashboard_authentication_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_authentication_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Dashboard_First_View_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } =
    dashboard_authentication_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'logining user...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Dashboard_First_View_Modal;
