import { use_Profile_First_Business_State_Hook_Handler } from '@/contexts/dashboard_context/profile_first_business_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  business_details_form_advanced_props,
  profile_business_company_verification_model_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Keyboard } from 'react-native';

const profile_first_business_verification_model = () => {
  const { successModalRef } = use_Success_Context_Handler();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const {
    businessTypeModalRef,
    ownShareModalRef,
    businessCategoryModalRef,
    businessRegDateModalRef,
    setUpdateBusinessType,
    updateBusinessType,
    updateBusinessOwnership,
    setUpdateBusinessOwnership,
    updateBusinessCategory,
    setUpdateBusinessCategory,
    updateBusinessRegDate,
    setUpdateBusinessRegDate,
    owner_status_indicator,
    set_owner_status_indicator,
  } = use_Profile_First_Business_State_Hook_Handler();

  // Form handlers
  const { control, handleSubmit, formState } =
    useFormContext<profile_business_company_verification_model_type>();

  // // Form submission handler
  const onValidateBusinessCompanyVerification = async (
    data: business_details_form_advanced_props
  ) => {
    await Keyboard.dismiss();

    setTimeout(() => {
      const {
        companyRegDate,
        companyName,
        companyRegNo,
        companyRegType,
        companyPhoneNumber,
        companyEmail,
        companyCategory,
      } = data;

      router.replace({
        pathname:
          '/dashboard/profile/profile_verification/profile_business_verification/Profile_Business_Address_Verification',
        params: {
          companyRegDate,
          companyName,
          companyRegNo,
          companyRegType,
          companyPhoneNumber,
          companyEmail,
          companyCategory,
        },
      });
    }, 400);
  };

  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: {
      companyName: string;
      companyRegNo: string;
      companyEmail: string;
      companyPhoneNumber: string;
    }) => {
      onValidateBusinessCompanyVerification({
        ...data,
        companyRegDate: updateBusinessRegDate,
        companyRegType: updateBusinessType,
        companyCategory: updateBusinessCategory,
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  const handleForm = () => {
    if (
      !updateBusinessType ||
      !updateBusinessCategory ||
      !updateBusinessRegDate
    ) {
      return;
    }

    if (updateBusinessType === 'Sole Proprietorship') {
      return handleFormSubmit();
    }

    if (updateBusinessOwnership === 'Yes, I own at least 10%') {
      handleFormSubmit();
    }
  };

  const updateCompanyType = (data: { value: string }) => {
    setUpdateBusinessType(data?.value);
  };

  const updateCompanyOwnerShip = (data: { value: string }) => {
    setUpdateBusinessOwnership(data?.value);
  };

  const updateCompanyCategory = (data: { value: string }) => {
    setUpdateBusinessCategory(data?.value);
  };

  const updateCompanyRegDate = (data: any) => {
    setUpdateBusinessRegDate(data);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handleForm,
      formState,
      control,
      successModalRef,
      updateCompanyType,
      updateCompanyOwnerShip,
      updateCompanyCategory,
      updateCompanyRegDate,
      businessTypeModalRef,
      ownShareModalRef,
      businessCategoryModalRef,
      businessRegDateModalRef,
      updateBusinessType,
      updateBusinessOwnership,
      updateBusinessCategory,
      updateBusinessRegDate,
      owner_status_indicator,
      set_owner_status_indicator,
    }),
    [
      formState.isValid,
      formState.errors,
      updateBusinessType,
      updateBusinessOwnership,
      updateBusinessCategory,
      updateBusinessRegDate,
      owner_status_indicator,
    ]
  );
};

export default profile_first_business_verification_model;
