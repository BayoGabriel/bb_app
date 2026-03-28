import sign_up_first_screen_model from '@/api/models/auth_model/sign_up_auth_model/sign_up_first_screen_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Sign_Up_View_Screen_Modal = ({ children }: children_Props) => {
  const { loaderRef, errorModalRef, setStatus, status } =
    sign_up_first_screen_model();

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

export default Sign_Up_View_Screen_Modal;
