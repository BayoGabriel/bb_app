import { modalRefSheet } from '@/types/general_types/general_type';
import { useRouter } from 'expo-router';

const use_verification_navigator = (
  verifyState: any,
  companyData: any,
  webViewRef: modalRefSheet
) => {
  const router = useRouter();

  // console.log(verifyState, 'verifyStateverifyState___verifyState');

  const start_verification = async () => {
    if (verifyState?.email === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Email_Verification'
      );
    } else if (verifyState?.bvn === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Bvn_Verification'
      );
    }
    // else if (verifyState?.faceVerifyselfieBlob === false) {
    //   // router.push('/home/profileScreens/verificationScreens/SelfieVerification');
    //   webViewRef.current?.expand();
    // }
    else if (verifyState?.address === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Address_Verification'
      );
    } else if (verifyState?.selfie === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Selfie_Verification'
      );
    } else if (
      verifyState?.IDNumber === false
      // ||
      // verifyState?.IDImageExt === false
    ) {
      router.replace({
        pathname:
          '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Document_Verification',
        params: {
          DocumentNumber: verifyState?.IDNumber,
          DocumentImage: verifyState?.IDImageExt,
        },
      });
    }
    // else if (companyData === null || companyData === undefined) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification'
    //   );
    // } else if (companyData?.verifications?.companyRegNo === false) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification'
    //   );
    // } else if (companyData?.verifications?.companyAddress === false) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Company_Address_Verification'
    //   );
    // } else if (companyData?.verifications?.addressVerificationUrl === false) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Document_Verification'
    //   );
    // } else if (
    //   companyData?.verifications?.incorporationCertificateUrl === false
    // ) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Incorperation_Cert_Verification'
    //   );
    // } else if (companyData?.verifications?.mermatDocUrl === false) {
    //   router.replace(
    //     '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Memorandom_Verification'
    //   );
    // }
    else {
      // router.replace('/home/profileScreens/verificationScreens/FinalStepVerification');
    }
  };

  return { start_verification };
};

export default use_verification_navigator;

export const use_business_verification_navigator = (companyData: any) => {
  const router = useRouter();

  const start_verification = async () => {
    if (companyData === null || companyData === undefined) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification'
      );
    } else if (companyData?.verifications?.companyRegNo === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification'
      );
    } else if (companyData?.verifications?.companyAddress === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Company_Address_Verification'
      );
    } else if (companyData?.verifications?.addressVerificationUrl === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Document_Verification'
      );
    } else if (
      companyData?.verifications?.incorporationCertificateUrl === false
    ) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Incorperation_Cert_Verification'
      );
    } else if (companyData?.verifications?.mermatDocUrl === false) {
      router.replace(
        '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Memorandom_Verification'
      );
    } else {
      // router.replace('/home/profileScreens/verificationScreens/FinalStepVerification');
    }
  };

  return { start_verification };
};
