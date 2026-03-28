import { use_switch_company_api_query } from '@/api/services/general_services/switch_company_api_services';
import CONSTANT from '@/constants/contants';
import { app_screen_context_data } from '@/contexts/context';
import { use_Overview_Context_Modal_Handler } from '@/contexts/dashboard_context/overview_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useMemo } from 'react';

const dashboard_overview_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
    verifyNowRef,
    refreshing,
    setRefreshing,
  } = use_Global_State_Modal_Handler();

  const { removeItem } = Use_Local_Storage(CONSTANT.BULK_TRANSFER);

  const queryClient = useQueryClient();

  const { getItem, setItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE,
  );

  const {
    companies,
    account,
    userData,
    companyID,
    default_company,
    isLoading,
  } = app_screen_context_data();

  const {
    accountModalRef,
    handleOpenAccountModel,
    handleCloseAccountModel,
    qrCodeModalRef,
    handleOpenQrCodeModal,
    handleCloseQrCodeModal,
    sendMoneyModalRef,
    handleOpenSendMoneyModalRef,
    handleCloseSendMoneyModalRef,
    handleOpenBankModal,
    handleCloseBankModal,
    manageBusinessModalRef,
    handleOpenManageBusinessModalRef,
    handleCloseManageBusinessModalRef,
    selected_business,
    set_selected_business,
  } = use_Overview_Context_Modal_Handler();

  const { refetch } = use_switch_company_api_query(
    setStatus,
    loaderRef,
    errorModalRef,
    setLoaderState,
    set_selected_business,
  );

  const handle_manage_business = () => {
    if (selected_business) return;

    handleCloseManageBusinessModalRef();
    router.push(`/dashboard/profile/business_management`);
  };

  const handle_select_company = async (data: any) => {
    setLoaderState(true);

    set_selected_business(data);

    const details = await getItem();

    await setItem({ ...details, companyID: data?.companyID });

    setTimeout(async () => {
      refetch();
    }, 1500);
  };

  const onRefresh = async () => {
    setRefreshing(true);

    queryClient.invalidateQueries({ queryKey: ['user_data'] });

    queryClient.invalidateQueries({
      queryKey: ['transaction_overview_history', companyID, 0, 3],
    });

    queryClient.invalidateQueries({
      queryKey: ['get_pending_payment_normal', companyID],
    });

    await queryClient.invalidateQueries({
      queryKey: ['get_total_notification_count', companyID],
    });

    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  // async function receivePayment() {
  //   try {
  //     await NfcManager.start();
  //     await NfcManager.requestTechnology(NfcTech.Ndef);

  //     const tag = await NfcManager.getTag();

  //     const payload = Ndef.text.decodePayload(tag.ndefMessage[0].payload);

  //     const data = JSON.parse(payload);
  //     console.log('Received:', data);
  //   } finally {
  //     NfcManager.cancelTechnologyRequest();
  //   }
  // }

  // async function receivePayment() {
  //   try {
  //     await NfcManager.start();
  //     await NfcManager.requestTechnology(NfcTech.Ndef);

  //     const tag = await NfcManager.getTag();

  //     if (!tag?.ndefMessage?.length) {
  //       throw new Error('No NDEF message found');
  //     }

  //     // ✅ FIX: force Uint8Array
  //     const payloadBytes = Uint8Array.from(tag.ndefMessage[0].payload);

  //     const payload = Ndef.text.decodePayload(payloadBytes);

  //     const data = JSON.parse(payload);

  //     console.log(
  //       data,
  //       'nfc collection working fine in 2025 section of nfc we cna do that in our ouwn way',
  //     );

  //     console.log('Received:', data);
  //   } catch (e) {
  //     console.warn('NFC read error', e);
  //   } finally {
  //     NfcManager.cancelTechnologyRequest();
  //   }
  // }

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      accountModalRef,
      handleOpenAccountModel,
      handleCloseAccountModel,
      qrCodeModalRef,
      handleOpenQrCodeModal,
      handleCloseQrCodeModal,
      sendMoneyModalRef,
      handleOpenSendMoneyModalRef,
      handleCloseSendMoneyModalRef,
      handleOpenBankModal,
      handleCloseBankModal,
      removeItem,
      manageBusinessModalRef,
      handleOpenManageBusinessModalRef,
      handleCloseManageBusinessModalRef,

      companies,
      account,
      userData,
      default_company,
      isLoading,

      handle_manage_business,
      handle_select_company,
      selected_business,
      loaderState,
      companyID,

      verifyNowRef,

      refreshing,
      onRefresh,
      // receivePayment,

      status,
      setStatus,
      loaderRef,
      errorModalRef,
    }),
    [
      selected_business,
      loaderState,
      companies,
      account,
      userData,
      refreshing,
      companies,
      account,
      userData,
      companyID,
      default_company,
      isLoading,
      status,
    ],
  );
};

export default dashboard_overview_model;
