import profile_email_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_email_verification_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Email_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus } =
    profile_email_verification_model();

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

export default Profile_Email_Verification_View_Modal;
