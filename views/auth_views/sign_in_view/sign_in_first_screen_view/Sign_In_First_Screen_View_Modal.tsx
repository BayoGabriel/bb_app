import sign_in_model from '@/api/models/auth_model/sign_in_auth_model/sign_in_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Sign_In_First_Screen_View_Modal = ({ children }: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus } = sign_in_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verifying Otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Sign_In_First_Screen_View_Modal;
