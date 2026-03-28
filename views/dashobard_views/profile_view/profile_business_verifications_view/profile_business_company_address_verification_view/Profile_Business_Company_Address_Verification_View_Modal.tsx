import profile_business_company_address_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_company_address_verification_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Successful_Full_Modal from '@/components/modals/App_Successful_Full_Modal';
import { COLORS } from '@/constants/Colors';
import close_modal_and_navigate from '@/helper_functions/dashboard_helper_function/dashboard_profile_helper_function/general_profile_helper_function';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Business_Company_Address_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const { loaderRef, errorModalRef, status, setStatus, successModalRef } =
    profile_business_company_address_verification_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verifying Business Details...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <App_Successful_Full_Modal
        ref={successModalRef}
        title={'Address Verification Complete'}
        text={
          'Great job! Your Address Verification is complete. To unlock all features, please complete your business verification.'
        }
        subButtonText={'Continue Address Proof Verification'}
        buttonText={'Done'}
        showSubButton={true}
        subButtonPress={async () =>
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Document_Verification'
          )
        }
        buttonPress={async () =>
          close_modal_and_navigate(
            successModalRef,
            '/dashboard/tab_screen/Profile'
          )
        }
        titleColorButton={COLORS.white}
      />
    </Fragment>
  );
};

export default Profile_Business_Company_Address_Verification_View_Modal;
