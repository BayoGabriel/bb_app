import { app_screen_context_data } from '@/contexts/context';
import { use_Profile_Document_State_Handler } from '@/contexts/dashboard_context/profile_document_state_hook';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const profile_business_address_document_verification_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { successModalRef, DocumentmodalRef } = use_Success_Context_Handler();

  const { selectedId, setSelectedId } = use_Profile_Document_State_Handler();

  const { companyID } = app_screen_context_data();

  const handleFormSubmit = () => {
    successModalRef.current?.expand();

    loaderRef.current?.close();
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      handleFormSubmit,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      successModalRef,
      DocumentmodalRef,
      setSelectedId,
      selectedId,
      companyId: companyID,
    }),
    [status.description, selectedId, companyID]
  );
};

export default profile_business_address_document_verification_model;
