import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import { useMemo } from 'react';

const business_details_management_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { photoModalRef } = use_Success_Context_Handler();

  const { params } = app_screen_extra_context_data();

  const { companyData, account } = params;

  const on_copy = () => {
    copy_to_clipboard(account?.accountNumber);

    toast_ios_copied('Copied');
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      companyData,
      account,
      photoModalRef,
      on_copy,
    }),
    [status, companyData, account],
  );
};

export default business_details_management_model;
