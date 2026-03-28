import { app_screen_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const profile_business_cert_document_model = () => {
  const { status, setStatus, loaderRef, errorModalRef, loaderMessage } =
    use_Global_State_Modal_Handler();

  const { successModalRef } = use_Success_Context_Handler();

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
      companyId: companyID,
      loaderMessage,
    }),
    [status.description, companyID, loaderMessage]
  );
};

export default profile_business_cert_document_model;
