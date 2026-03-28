import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';

const beneficiary_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    remove_beneficiary,
    set_remove_beneficiary,
    benficiaryRemoveRef,
    beneficiary,
    set_beneficiary,
  } = use_Global_State_Modal_Handler();

  const { path } = app_screen_extra_context_data();

  useEffect(() => {
    set_beneficiary(path);
  }, [path]);

  const handle_router_beneficiry_to_transfer = (item: any) => {
    if (item?.category === 'bill') return;

    const payload =
      item?.category === 'bold'
        ? {
            receiverName: item?.tag,
            imageExtension: item?.beneficiaryProfilePhotoExt || '',
            receiverAccount: item?.isBusinessAccount
              ? item?.accountNumber
              : '234' + item?.accountNumber.slice(1, 11),
            displayAccount: item?.accountNumber,
            isBold: true,
            transactionType: 'bold to bold',
            category: 'bold',
            bankName: 'BoldApp',
            bankCode: '',
            isBusinessAccount: item?.isBusinessAccount,
          }
        : {
            receiverName: item?.tag,
            imageExtension: item?.bankName || '',
            receiverAccount: item?.accountNumber,
            displayAccount: item?.accountNumber,
            bankAccount: item?.accountNumber,
            isBold: false,
            transactionType: 'Bank-transfer',
            category: 'transfer',
            bankName: item?.bankName,
            tag: item?.tag,
            bankCode: item?.bankCode,
            isBusinessAccount: false,
            logoImage: item?.logoImage,
          };

    router.push({
      pathname: '/dashboard/send_money/Send_Amount',
      params: {
        transferParams: JSON.stringify(payload),
      },
    });
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_router_beneficiry_to_transfer,
      remove_beneficiary,
      set_remove_beneficiary,
      benficiaryRemoveRef,
      beneficiary,
      set_beneficiary,
    }),
    [status.description, loaderRef.current, beneficiary, remove_beneficiary],
  );
};

export default beneficiary_model;
