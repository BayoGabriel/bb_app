import in_app_forgot_password_basic_user_data_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_password_basic_user_data_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import { Fragment } from 'react';

const Security_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } =
    in_app_forgot_password_basic_user_data_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Verifying Phone Number...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Security_Modal;
