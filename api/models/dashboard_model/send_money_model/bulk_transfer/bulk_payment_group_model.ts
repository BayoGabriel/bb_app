import { use_dashboard_banks_list_serivces_query } from '@/api/services/dashboard_services/transfer_services/get_all_banks_services';
import CONSTANT from '@/constants/contants';
import { app_screen_context_data } from '@/contexts/context';
import { use_Bulk_Transfer_Context_Modal_Handler } from '@/contexts/dashboard_context/bulk_transfer_context';
import { use_Send_To_Bold_Context_Modal_Handler } from '@/contexts/dashboard_context/send_to_bold_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { collect_user_details } from '@/helper_functions/general_helper_function/collect_user_details';
import { handle_select_account_contact_helper } from '@/helper_functions/general_helper_function/contact_list_selection_helper_function';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo } from 'react';
import { Keyboard } from 'react-native';
import { bulk_payment_adding_account_details_model } from './bulk_payment_adding_account_details_model';
import { bulk_payment_adding_group_model } from './bulk_payment_adding_group_model';
import bulk_transfer_validate_account_model from './bulk_transfer_validate_account_model';

const bulk_payment_group_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderDataState,
    setLoaderMessage,
    loaderState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { setItem, getItem } = Use_Local_Storage(CONSTANT.BULK_TRANSFER);

  const { handle_submit_validation } = bulk_transfer_validate_account_model();

  const {
    showInfo,
    setShowInfo,
    accountNum,
    setAccountNum,
    handleInput,
    handleSend,
    officeSalaryRef,
    officeSalaryChange,
    officeSalary,
    handleGroupName,
    handleCloseAddGroup,
    addGroupRef,
    handleOpenAddGroup,
    handleOpenOfficeSalary,
    deleteModal,
    deleteAccoumtModal,
    openDeleteModal,
    closeDeleteModal,
    editModalRef,
    bulkTo,
    setBulkTo,
    handleOpenBankModal,
    handleCloseBankModal,
    bankModalRef,
    group_input_data,
    get_group_id,
    set_get_group_id,
    set_group_input_data,
    isEditing,
    setIsEditing,
    openEditModal,
    closeEditModal,
    open_contact,
    contactModalRef,
    resovled_account_number,
    set_resovled_account_number,
    amount,
    set_amount,
    group_account_list,
    set_group_account_list,
    get_account_id,
    set_get_account_id,

    transfer_indicator,
    set_transfer_indicator,
  } = use_Bulk_Transfer_Context_Modal_Handler();

  const handle_clear_salary_details = () => {
    set_resovled_account_number('');

    set_transfer_resolvered_beneficiary({});

    set_amount('');

    setBank({ name: '', code: '' });

    set_transfer_indicator('personal');

    setBulkTo(true);
  };

  const {
    transfer_resolvered_beneficiary,
    set_transfer_resolvered_beneficiary,
    bank,
    setBank,
  } = use_Send_To_Bold_Context_Modal_Handler();

  const { handle_adding_inputed_data } =
    bulk_payment_adding_account_details_model();

  const { handle_inputed_data, group_data } = bulk_payment_adding_group_model();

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

  const handle_select_bank = (data: any) => {
    setBank(data);
  };

  const handleChangeText = (value: string) => {
    set_resovled_account_number(value);
  };

  const onChangeTextAmount = (value: string) => {
    set_amount(Number(value));
  };

  useEffect(() => {
    if (
      bulkTo &&
      resovled_account_number.length === 10 &&
      transfer_indicator?.toLowerCase() === 'business'
    ) {
      Keyboard.dismiss();

      handle_bold_account_number();
      return;
    }

    if (
      bulkTo &&
      resovled_account_number.length === 11 &&
      transfer_indicator?.toLowerCase() === 'personal'
    ) {
      Keyboard.dismiss();

      handle_bold_account_number();
      return;
    }

    if (bank?.bankCode && !bulkTo && resovled_account_number.length === 10) {
      Keyboard.dismiss();

      handle_bold_account_number();
      return;
    }
  }, [resovled_account_number, bank]);

  const handle_add_group = () => {
    const data = group_data?.find(
      (item: any) =>
        item?.groupName?.toLowerCase() === group_input_data.name?.toLowerCase(),
    );

    if (data) {
      Keyboard.dismiss();

      setStatus({
        title: 'Error Processing request',
        description: 'This Group name already exist.',
        error: true,
      });

      set_group_input_data({ name: '' });
      addGroupRef.current?.close();
      errorModalRef.current?.expand();
      return;
    }

    Keyboard.dismiss();

    setTimeout(() => {
      addGroupRef.current?.close();

      handle_inputed_data({ groupName: group_input_data.name });
    }, 400);
  };

  const handle_office_salary = () => {
    Keyboard.dismiss();

    closeEditModal();

    handleOpenOfficeSalary();
  };

  const selectContactFromContactList = useCallback(
    (details: any) => {
      handle_select_account_contact_helper({
        details,
        collect_user_details,
        contactModalRef,
        errorModalRef,
        setStatus,
        select_account: set_resovled_account_number,
      });
    },
    [accountNum, status],
  );

  const handle_resolved_account_display = () => {
    setLoaderState(false);
  };

  const handle_bold_account_number = async () => {
    Keyboard.dismiss();

    setLoaderMessage('Fetching Beneficiary...');

    setTimeout(() => {
      setLoaderState(true);

      const accountNumber = resovled_account_number;

      const payload = {
        accountNumber,
        bankCode: bulkTo ? '' : bank?.bankCode,
        isBoldAccount: transfer_indicator === 'personal' ? false : true,
        refetch: handle_resolved_account_display,
      };

      handle_submit_validation(payload);
    }, 300);
  };

  const handle_adding_account_to_group = () => {
    Keyboard.dismiss();

    setTimeout(() => {
      officeSalaryRef.current?.close();

      setLoaderMessage('Adding account to group...');

      setTimeout(() => {
        loaderRef.current?.expand();

        const payload = {
          amount: Number(amount),
          accountName: transfer_resolvered_beneficiary?.accountName,
          accountNumber: resovled_account_number,
          bankCode: bulkTo ? '' : bank?.bankCode,
          bankName: bulkTo ? 'Boldswitch' : bank?.name,
          isBoldAccount: bulkTo,
          isBold: bulkTo,
          isBusinessAccount: bulkTo
            ? transfer_indicator?.toLowerCase() === 'personal'
              ? false
              : true
            : false,
          groupID: get_group_id?.id,
          handle_clear_salary_details,
          companyID,
        };

        handle_adding_inputed_data(payload);
      }, 200);
    }, 500);
  };

  const handle_select_group = async (accounts: any[], group_Id: string) => {
    set_group_account_list(accounts);

    set_get_group_id({ id: group_Id });
  };

  const handle_toggle = () => {
    Keyboard.dismiss();

    reset('second');

    setBulkTo((pre: boolean) => !pre);
  };

  const handle_delete_account = (data: any) => {
    Keyboard.dismiss();

    set_get_account_id({ id: data?._id });
    editModalRef.current?.close();

    setTimeout(() => {
      deleteAccoumtModal.current?.expand();
    }, 100);
  };

  const closeAccountDeleteModal = () => {
    set_get_account_id({ id: '' });

    set_get_group_id({ id: '' });

    deleteAccoumtModal.current?.close();
  };

  const handle_select_account_for_edit = (data: any) => {
    if (get_account_id?.id === data?._id) {
      set_get_account_id({ id: '' });
      setIsEditing(false);
    } else {
      setIsEditing(true);
      set_get_account_id({ id: data?._id });
    }
  };

  const handle_bulk_transfer = async (item: any) => {
    const amount = await item.accounts.reduce(
      (acc: number, account: any) => acc + account.amount,
      0,
    );

    if (amount > 0) {
      const storage = await getItem();

      if (storage === undefined) {
        await setItem([{ ...item }]);

        setTimeout(() => {
          router.push('/dashboard/send_money/bulk_transfer');
        }, 40);

        return;
      }

      const stored = storage?.find((data: any) => data?._id === item?._id);

      if (!stored) {
        setItem([...storage, { ...item }]);

        setTimeout(() => {
          router.push('/dashboard/send_money/bulk_transfer');
        }, 40);

        return;
      }

      setStatus({
        error: true,
        title: 'Add Already',
        description: 'This Group has been add to the payment list...',
      });

      errorModalRef?.current?.expand();
    } else {
      setStatus({
        error: true,
        title: 'Group not valid',
        description: 'This Group has no amount or member...',
      });

      errorModalRef?.current?.expand();
    }
  };

  const reset = (type: string) => {
    set_transfer_resolvered_beneficiary({});

    set_resovled_account_number('');

    set_amount('');

    setBank({});

    if (type === 'first') {
      set_get_account_id({ id: '' });

      set_get_group_id({ id: '' });
    }

    setIsEditing(false);
  };

  const handle_transfer_indicator = (text: string) => {
    console.log(text, 'text__text');
    set_transfer_indicator(text);

    set_amount('');

    set_transfer_resolvered_beneficiary({});

    set_resovled_account_number('');
  };

  return useMemo(
    () => ({
      bank,
      setBank,
      showInfo,
      setShowInfo,
      accountNum,
      setAccountNum,
      handleInput,
      handleSend,
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      openEditModal,
      officeSalaryRef,
      officeSalaryChange,
      officeSalary,
      handleGroupName,
      addGroupRef,
      handleOpenAddGroup,
      deleteModal,
      deleteAccoumtModal,
      openDeleteModal,
      closeDeleteModal,
      editModalRef,
      bulkTo,
      setBulkTo,
      handleOpenBankModal,
      handleCloseBankModal,
      bank_list_loader: isLoading,
      handle_select_bank,
      bankModalRef,
      bank_list_data: data,
      handleOpenOfficeSalary,
      group_input_data,
      get_group_id,
      set_get_group_id,
      loaderDataState,
      setLoaderDataState,
      handle_add_group,
      handleCloseAddGroup,
      isEditing,
      setIsEditing,
      handle_office_salary,
      open_contact,
      contactModalRef,
      selectContactFromContactList,
      handle_bold_account_number,
      transfer_resolvered_beneficiary,
      resovled_account_number,
      handleChangeText,
      onChangeTextAmount,
      amount,
      loaderState,
      handle_adding_account_to_group,
      group_account_list,
      handle_select_group,
      handle_toggle,
      handle_delete_account,
      get_account_id,
      closeAccountDeleteModal,
      handle_bulk_transfer,
      handle_select_account_for_edit,
      reset,
      transfer_indicator,
      handle_transfer_indicator,
    }),
    [
      status.title,
      officeSalary,
      bulkTo,
      group_input_data,
      get_group_id,
      loaderDataState,
      setLoaderDataState,
      transfer_resolvered_beneficiary,
      resovled_account_number,
      amount,
      loaderState,
      group_account_list,
      bank,
      get_account_id,
      isEditing,
      transfer_indicator,
    ],
  );
};

export default bulk_payment_group_model;
