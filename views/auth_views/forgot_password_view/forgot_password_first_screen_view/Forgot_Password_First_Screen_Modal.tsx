import forgot_password_basic_user_data_model from '@/api/models/auth_model/forgot_password_model/forgot_password_basic_user_data_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Forgot_Password_First_Screen_Modal = ({ children }: children_Props) => {
  const { loaderRef, errorModalRef, setStatus, status } =
    forgot_password_basic_user_data_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
         loaderRef={loaderRef}
         errorModalRef={errorModalRef}
         status={status}
         setStatus={setStatus}
         loaderText={'sending otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Forgot_Password_First_Screen_Modal;
