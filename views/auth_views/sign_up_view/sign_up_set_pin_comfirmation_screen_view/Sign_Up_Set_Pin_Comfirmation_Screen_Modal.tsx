import sign_up_set_pin_confirmation_model from '@/api/models/auth_model/sign_up_auth_model/sign_up_set_pin_confirmation_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Sign_Up_Set_Pin_Comfirmation_Screen_Modal = ({
  children,
}: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus } =
    sign_up_set_pin_confirmation_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Signup user...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Sign_Up_Set_Pin_Comfirmation_Screen_Modal;
