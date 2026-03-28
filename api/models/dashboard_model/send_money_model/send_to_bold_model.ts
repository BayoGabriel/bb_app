import { use_transfer_beneficiary_checker_serivces_query } from '@/api/services/dashboard_services/transfer_services/transfer_beneficiary_checker_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { collect_user_details } from '@/helper_functions/general_helper_function/collect_user_details';
import { handle_select_account_contact_helper } from '@/helper_functions/general_helper_function/contact_list_selection_helper_function';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Keyboard } from 'react-native';
import dashboard_transfer_beneficary_add_model from './transfer_beneficiary_add_model';
import transfer_validate_account_model from './transfer_validate_account_model';

const send_to_bold_model = (beneficiary_refetch?: any) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    loaderMessage,
    setLoaderMessage,
  } = use_Global_State_Modal_Handler();

  const { account } = app_screen_context_data();

  console.log(account, 'account___account_5010486745.  in used now 5010934925');

  const {
    benficiaryRemoveRef,
    benficiaryRef,
    bankModalRef,
    handleOpenBankModal,
    handleCloseBankModal,
    setShowInfo,
    accountNum,
    setAccountNum,
    handleInput,
    contactModalRef,
    transfer_resolvered_beneficiary,
    beneficiary_checker,
    set_beneficiary_checker,
    set_beneficiary_adding,
    beneficiary_adding,
    remove_beneficiary,
    set_remove_beneficiary,
    button_title,
    set_button_title,
  } = use_Send_To_Bold_Context_Modal_Handler();

  const { refetch } = use_transfer_beneficiary_checker_serivces_query(
    setStatus,
    loaderRef,
    errorModalRef,
    benficiaryRef,
    { category: 'bold', accountNumber: accountNum },
    set_beneficiary_checker,
  );

  const { handle_submit_validation } = transfer_validate_account_model();

  const { handle_add_beneficiary } = dashboard_transfer_beneficary_add_model(
    'bold',
    '',
    beneficiary_refetch,
  );

  const selectContactFromContactList = useCallback(
    (details: any) => {
      handle_select_account_contact_helper({
        details,
        collect_user_details,
        contactModalRef,
        errorModalRef,
        setStatus,
        select_account: setAccountNum,
      });
    },
    [account, status],
  );

  const handle_account_number = async () => {
    Keyboard.dismiss();

    // setLoaderMessage('Fetching Beneficiary...');

    setTimeout(() => {
      loaderRef.current?.expand();

      const accountNumber = accountNum;

      const payload = {
        accountNumber,
        bankCode: '',
        isBoldAccount:
          button_title?.toLowerCase() === 'personal' ? false : true,
        refetch,
      };

      handle_submit_validation(payload);
    }, 200);
  };

  useMemo(() => {
    if (button_title?.toLowerCase() === 'personal') {
      if (accountNum.length == 11) {
        handle_account_number();
      }
    } else {
      if (accountNum.length == 10) {
        handle_account_number();
      }
    }
  }, [accountNum]);

  const adding_beneficiary = () => {
    set_beneficiary_adding(true);

    const accountNumber = accountNum;

    const payload = {
      category: 'bold',
      tag: transfer_resolvered_beneficiary?.accountName,
      accountNumber,
      isBusinessAccount:
        button_title?.toLowerCase() === 'personal' ? false : true,
    };

    handle_add_beneficiary(payload);
  };

  const handle_router_to_transfer = () => {
    const accountNumber = accountNum;

    const payload = {
      receiverName: transfer_resolvered_beneficiary?.accountName,
      imageExtension: transfer_resolvered_beneficiary?.profileImageExt || '',
      receiverAccount:
        button_title?.toLowerCase() === 'personal'
          ? '234' + accountNumber.slice(1, 11)
          : accountNumber,
      displayAccount: accountNumber,
      isBold: true,
      transactionType: 'bold to bold',
      category: 'bold',
      bankName: 'BoldApp',
      bankCode: '',
      isBusinessAccount:
        button_title?.toLowerCase() === 'personal' ? false : true,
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
    };

    router.push({
      pathname: '/dashboard/send_money/Send_Amount',
      params: {
        transferParams: JSON.stringify(payload),
      },
    });

    benficiaryRef.current?.close();
  };

  const handle_reset_time = () => {
    setAccountNum('');
  };

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      benficiaryRemoveRef,
      benficiaryRef,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      bankModalRef,
      handleOpenBankModal,
      handleCloseBankModal,
      setShowInfo,
      accountNum,
      setAccountNum,
      handleInput,
      contactModalRef,
      selectContactFromContactList,
      account_name: account?.accountName,
      account_number: account?.accountNumber,
      transfer_resolvered_beneficiary,
      beneficiary_checker,
      handle_router_to_transfer,
      handle_router_beneficiry_to_transfer,
      adding_beneficiary,
      beneficiary_adding,
      remove_beneficiary,
      set_remove_beneficiary,
      loaderDataState,
      loaderMessage,
      button_title,
      set_button_title,
      handle_reset_time,
    }),
    [
      accountNum,
      transfer_resolvered_beneficiary,
      status?.title,
      beneficiary_checker,
      beneficiary_adding,
      remove_beneficiary,
      loaderDataState,
      loaderMessage,
      button_title,
    ],
  );
};

export default send_to_bold_model;
