import dashboard_bills_tv_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_tv_list_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Bills_Tv_First_Screen_View_Modal = ({ children }: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus } =
    dashboard_bills_tv_list_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'getting tv list...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Bills_Tv_First_Screen_View_Modal;
