import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';

export const transfer_beneficiary_checker_model = (bank_type: string) => {
  const { status, setStatus, loaderRef, errorModalRef, loaderDataState } =
    use_Global_State_Modal_Handler();

  const {
    transfer_resolvered_beneficiary,
    set_transfer_resolvered_beneficiary,
  } = use_Send_To_Bold_Context_Modal_Handler();
};
