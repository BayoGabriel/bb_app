import forgot_confirm_passcode_model from '@/api/models/auth_model/forgot_password_model/forgot_confirm_passcode_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import { Fragment } from 'react';

export default function Forgot_Password_Confirm_New_Passcode_View_Modal({
  children,
}: children_Props) {
  const { status, setStatus, loaderRef, errorModalRef } =
    forgot_confirm_passcode_model();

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
}
