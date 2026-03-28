import in_app_forgot_confirm_passcode_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_confirm_passcode_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import { Fragment } from 'react';

export default function In_App_Forgot_Password_Confirm_New_Passcode_View_Modal({
  children,
}: children_Props) {
  const { status, setStatus, loaderRef, errorModalRef } =
    in_app_forgot_confirm_passcode_model();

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
