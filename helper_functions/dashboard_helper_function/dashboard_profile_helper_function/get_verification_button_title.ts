export const get_verification_button_title = (
  verify_state: any,
  userData: any
): string => {
  if (
    !verify_state?.NIN &&
    verify_state?.bvn &&
    verify_state?.email &&
    userData?.isVerified
  ) {
    return 'Upgrade Account';
  }

  if (
    verify_state?.IDImageExt &&
    verify_state?.IDNumber &&
    verify_state?.NIN &&
    verify_state?.address &&
    verify_state?.selfie
  ) {
    if (!userData?.status) return 'Click to Activate Tier 2';

    return userData?.tier === 1 || userData?.status === 'processing'
      ? 'Processing Upgrade'
      : 'Done';
  }
  return 'Verify';
};

export const handle_verification_press = (
  verify_state: any,
  verify_company_state: any,
  userData: any,
  handle_upgrade: () => void,
  start_verification: () => void
  // handle_upgrade_business: () => void
): void => {
  if (verify_company_state === null) {
    if (
      verify_state?.IDImageExt &&
      verify_state?.IDNumber &&
      verify_state?.NIN &&
      verify_state?.address &&
      verify_state?.bvn &&
      verify_state?.email &&
      verify_state?.selfie
    ) {
      if (userData?.status !== 'processing') {
        handle_upgrade();
      }

      if (verify_company_state === null) {
        start_verification();
      }
    } else {
      start_verification();
    }
  }
  // else {
  //   const verify_company_stateData = verify_company_state?.verifications;

  //   if (
  //     verify_company_stateData?.companyAddress &&
  //     verify_company_stateData?.companyRegNo &&
  //     verify_company_stateData?.addressVerificationUrl &&
  //     verify_company_stateData?.incorporationCertificateUrl &&
  //     verify_company_stateData?.mermatDocUrl
  //   ) {
  //     handle_upgrade_business();
  //   } else {
  //     start_verification();
  //   }
  // }
};

export const is_verification_disabled = (userData: any): boolean => {
  return userData?.status === 'completed' || userData?.status === 'processing';
};

export const get_business_verification_button_title = (
  verify_state: any,
  userData: any
): string => {
  if (
    !verify_state?.NIN &&
    verify_state?.bvn &&
    verify_state?.email &&
    userData?.isVerified
  ) {
    return 'Upgrade Account';
  }

  if (
    verify_state?.IDImageExt &&
    verify_state?.IDNumber &&
    verify_state?.NIN &&
    verify_state?.address &&
    verify_state?.selfie
  ) {
    if (!userData?.status) return 'Click to Activate Tier 2';

    return userData?.tier === 1 || userData?.status === 'processing'
      ? 'Processing Upgrade'
      : 'Done';
  }
  return 'Verify';
};

export const handle_business_verification_press = (
  verify_company_state: any,
  start_verification: () => void,
  handle_upgrade_business: () => void
): void => {
  const verify_company_stateData = verify_company_state?.verifications;

  if (
    verify_company_stateData?.companyAddress &&
    verify_company_stateData?.companyRegNo &&
    verify_company_stateData?.addressVerificationUrl &&
    verify_company_stateData?.incorporationCertificateUrl &&
    verify_company_stateData?.mermatDocUrl
  ) {
    handle_upgrade_business();
  } else {
    start_verification();
  }
};
