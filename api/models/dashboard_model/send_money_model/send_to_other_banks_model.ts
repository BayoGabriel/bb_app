import { use_dashboard_banks_list_serivces_query } from '@/api/services/dashboard_services/transfer_services/get_all_banks_services';
import { use_transfer_beneficiary_checker_serivces_query } from '@/api/services/dashboard_services/transfer_services/transfer_beneficiary_checker_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { Keyboard } from 'react-native';
import dashboard_transfer_beneficary_add_model from './transfer_beneficiary_add_model';
import transfer_validate_account_model from './transfer_validate_account_model';

const send_to_other_banks_model = (beneficiary_refetch?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderMessage,
    setLoaderMessage,
  } = use_Global_State_Modal_Handler();

  const {
    benficiaryRemoveRef,
    benficiaryRef,
    bankModalRef,
    handleOpenBankModal,
    handleCloseBankModal,
    bank,
    setBank,
    showInfo,
    setShowInfo,
    accountNum,
    setAccountNum,
    handleInput,
    handleSend,
    beneficiary_checker,
    set_beneficiary_checker,
    set_beneficiary_adding,
    beneficiary_adding,
    transfer_resolvered_beneficiary,
    remove_beneficiary,
    set_remove_beneficiary,
  } = use_Send_To_Bold_Context_Modal_Handler();

  const { handle_submit_validation } = transfer_validate_account_model();

  const { handle_add_beneficiary } = dashboard_transfer_beneficary_add_model(
    'transfer',
    '',
    beneficiary_refetch,
  );

  const { account } = app_screen_context_data();

  const { refetch: check_beneficiary_refetch } =
    use_transfer_beneficiary_checker_serivces_query(
      setStatus,
      loaderRef,
      errorModalRef,
      benficiaryRef,
      { category: 'transfer', accountNumber: accountNum },
      set_beneficiary_checker,
    );

  const { data, refetch, isLoading } = use_dashboard_banks_list_serivces_query(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  useEffect(() => {
    if (isLoading) loaderRef.current?.expand();
  }, [isLoading]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handle_account_number = async () => {
    setTimeout(() => {
      setLoaderMessage('Fetching account details...');

      setTimeout(() => {
        loaderRef.current?.expand();

        const accountNumber = accountNum;

        const payload = {
          accountNumber,
          bankCode: bank?.bankCode,
          isBoldAccount: false,
          refetch: check_beneficiary_refetch,
        };

        handle_submit_validation(payload);
      }, 50);
    }, 50);
  };

  useMemo(() => {
    if (accountNum.length == 10 && bank?.bankCode) {
      Keyboard.dismiss();

      handle_account_number();
    }
  }, [accountNum, bank]);

  const handle_select_bank = (data: any) => {
    setBank(data);
  };

  console.log(bank, 'bank___bank');

  const adding_beneficiary = () => {
    set_beneficiary_adding(true);

    const accountNumber = accountNum;

    const payload = {
      tag: transfer_resolvered_beneficiary?.accountName,
      category: 'transfer',
      accountNumber,
      bankCode: bank?.bankCode,
      bankName: bank?.name,
      routingKey: bank?.routingKey,
      logoImage: bank?.logoImage,
    };

    handle_add_beneficiary(payload);
  };

  const handle_router_to_transfer = () => {
    const accountNumber = accountNum;

    const payload = {
      receiverAccount: accountNumber,
      displayAccount: accountNumber,
      isBold: false,
      transactionType: 'Bank-transfer',
      category: 'transfer',
      tag: transfer_resolvered_beneficiary?.accountName,
      receiverName: transfer_resolvered_beneficiary?.accountName,
      imageExtension: bank?.name,
      bankAccount: accountNumber,
      bankCode: bank?.bankCode,
      bankName: bank?.name,
      logoImage: bank?.logoImage,
      isBusinessAccount: false,
    };

    router.push({
      pathname: '/dashboard/send_money/Send_Amount',
      params: {
        transferParams: JSON.stringify(payload),
      },
    });

    benficiaryRef.current?.close();
  };

  const handle_router_beneficiry_to_transfer = (item: any) => {
    const payload = {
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

    benficiaryRef.current?.close();
  };

  return useMemo(
    () => ({
      benficiaryRemoveRef,
      bankModalRef,
      handleOpenBankModal,
      handleCloseBankModal,
      bank,
      setBank,
      showInfo,
      setShowInfo,
      accountNum,
      setAccountNum,
      benficiaryRef,
      handleInput,
      handleSend,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      account_name: account?.accountName,
      account_number: account?.accountNumber,
      bank_list_loader: isLoading,
      bank_list_data: data,
      handle_select_bank,
      beneficiary_checker,
      beneficiary_adding,
      adding_beneficiary,
      transfer_resolvered_beneficiary,
      handle_router_to_transfer,
      remove_beneficiary,
      set_remove_beneficiary,
      loaderMessage,
      handle_router_beneficiry_to_transfer,
    }),
    [
      accountNum,
      status?.title,
      isLoading,
      data,
      bank,
      beneficiary_checker,
      beneficiary_adding,
      transfer_resolvered_beneficiary,
      remove_beneficiary,
      loaderMessage,
    ],
  );
};

export default send_to_other_banks_model;
