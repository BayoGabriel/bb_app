import { use_profile_business_company_address_verification_services_mutation } from '@/api/services/dashboard_services/profile_services/profile_business_verification_services/profile_business_company_address_verification_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Profile_Business_Company_Address_State_Handler } from '@/contexts/dashboard_context/business_address_company_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  profile_business_company_address_verification_model_type,
  profile_major_business_company_address_verification_model_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

const profile_business_company_address_verification_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { successModalRef, DocumentmodalRef } = use_Success_Context_Handler();

  const { companyID } = app_screen_context_data();

  const { openDetails, setOpenDetails } =
    use_Profile_Business_Company_Address_State_Handler();

  // Form handlers
  const { control, handleSubmit, formState, getValues } =
    useFormContext<profile_business_company_address_verification_model_type>();

  const { street, city, state, postalCode } = getValues();

  // Mutation for API call
  const mutation =
    use_profile_business_company_address_verification_services_mutation(
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      companyID
    );

  // Form submission handler
  const onBusinessAddessValidate = async (
    data: profile_major_business_company_address_verification_model_type
  ) => {
    loaderRef.current?.expand();

    mutation.mutate(data);
  };

  // Wrapper for form submission
  const handleFormSubmit = handleSubmit(
    (data: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
    }) => {
      onBusinessAddessValidate({
        companyAddress: { ...data },
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  const handleShowDetails = () => {
    setOpenDetails(true);
  };

  const handleHideDetails = () => {
    setOpenDetails(false);
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      handleFormSubmit,
      handleShowDetails,
      handleHideDetails,
      mutation,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      DocumentmodalRef,
      companyId: companyID,
      street,
      city,
      state,
      postalCode,
      control,
      formState,
      openDetails,
    }),
    [
      mutation.isPending,
      formState.isValid,
      status.description,
      companyID,
      openDetails,
    ]
  );
};

export default profile_business_company_address_verification_model;
