import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Profile_Document_State_Handler } from '@/contexts/dashboard_context/profile_document_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { profile_document_verification_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Keyboard } from 'react-native';

const profile_document_verification_model = () => {
  const { DocumentmodalRef } = use_Success_Context_Handler();

  const { selectedId, setSelectedId } = use_Profile_Document_State_Handler();

  const { DocumentNumber, DocumentImage } = app_screen_extra_context_data();

  // Form handlers
  const { control, handleSubmit, formState, reset } =
    useFormContext<profile_document_verification_type>();

  // Form submission handler
  const onDocumentValidate = async (
    data: profile_document_verification_type
  ) => {
    await Keyboard.dismiss();

    setTimeout(() => {
      const { NIN, IDNumber, typeOfID } = data;

      router.push({
        pathname:
          '/dashboard/profile/profile_verification/profile_personal_verification/Profile_Upload_Verification',
        params: { NIN, IDNumber, typeOfID, DocumentNumber, DocumentImage },
      });
    }, 200);
  };

  // Wrapper for form submission

  const handleFormSubmit = handleSubmit(
    (data: { NIN?: string; IDNumber: string; typeOfID?: string }) => {
      onDocumentValidate({
        ...data,
        NIN:
          selectedId?.title?.toLowerCase() !== 'national identification number'
            ? data?.NIN
            : data?.IDNumber,
        typeOfID:
          selectedId?.title?.toLowerCase() === 'national identification number'
            ? 'NIN'
            : selectedId?.title?.toLowerCase() === 'driver license'
            ? 'DRIVERS_LICENSE'
            : selectedId?.title?.toLowerCase() === 'voters card'
            ? 'VOTERS_CARD'
            : selectedId?.title?.toUpperCase(),
      });
    },
    (errors) => {
      console.error('Validation errors:', errors);
    }
  );

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      control,
      handleFormSubmit,
      formState,
      DocumentmodalRef,
      selectedId,
      setSelectedId,
      reset,
    }),
    [formState.isValid, selectedId, reset]
  );
};

export default profile_document_verification_model;
