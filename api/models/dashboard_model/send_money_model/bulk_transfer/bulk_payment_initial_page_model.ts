import { bulk_payment_transfer_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_transfer';
import CONSTANT from '@/constants/contants';
import { app_screen_context_data } from '@/contexts/context';
import { use_Bulk_Transfer_Context_Modal_Handler } from '@/contexts/dashboard_context/bulk_transfer_context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import {
  Account,
  bulk_payment_transfer_props,
  Item,
} from '@/types/dashboard_types/bank_type';
import { useEffect, useMemo } from 'react';

export const bulk_payment_initial_page_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
    verifyNowRef,
  } = use_Global_State_Modal_Handler();

  const {
    transfer_bulk,
    set_transfer_bulk,
    reviewModalRef,
    handleOpenReviewModal,
    description,
    setDescription,
  } = use_Bulk_Transfer_Context_Modal_Handler();

  const { userData, account, companyID } = app_screen_context_data();

  const { successModalRef, inAppRef } = use_Success_Context_Handler();

  const { setItem, getItem, removeItem } = Use_Local_Storage(
    CONSTANT.BULK_TRANSFER,
  );

  const fetchData = async () => {
    setLoaderState(true);

    const storage = await getItem();

    set_transfer_bulk(storage);

    setLoaderState(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  //   useFocusEffect(() => {
  //     fetchData();
  //   });

  const handle_bulk_transfer = (data: any) => {
    const left_data = transfer_bulk?.filter(
      (item: any) => item?._id !== data?._id,
    );

    set_transfer_bulk(left_data);

    setItem(left_data);
  };

  const clear_bulk = () => {
    set_transfer_bulk([]);

    removeItem();
  };

  const mutation = bulk_payment_transfer_services(
    setStatus,
    loaderRef,
    errorModalRef,
    successModalRef,
  );

  const handle_payout_to_endpoint = (data: bulk_payment_transfer_props) => {
    mutation.mutate(data);
  };

  const handle_review_modal = () => {
    handleOpenReviewModal();
  };

  const handle_complete_pay = () => {
    const ids = transfer_bulk?.map((item: any) => item?._id);

    reviewModalRef.current?.close();

    setTimeout(() => {
      loaderRef?.current?.expand();

      const payload = {
        groupIDsArray: ids,
        currency: 'NGN',
        comment: description || 'Month December wages',
        category: 'transfer',
        isBold: true,
        companyID: companyID,
      };

      handle_payout_to_endpoint(payload);
    }, 40);
  };

  const cancel_modal_on_press = () => {
    // setAmount('0');

    clear_bulk();

    successModalRef.current?.close();
  };

  const calculateTotalAmount = (data?: Item[]): number => {
    if (!data || data.length === 0) return 0;

    return data.reduce((total: number, item: Item) => {
      const itemTotal =
        item.accounts?.reduce(
          (acc: number, account: Account) => acc + Number(account.amount || 0),
          0,
        ) ?? 0;

      return total + itemTotal;
    }, 0);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      reviewModalRef,
      setItem,
      getItem,
      removeItem,
      transfer_bulk,
      loaderState,
      handle_bulk_transfer,
      clear_bulk,
      handle_review_modal,
      handle_complete_pay,
      successModalRef,
      inAppRef,
      cancel_modal_on_press,
      calculateTotalAmount,
      description,
      setDescription,
      verifyNowRef,
      companyID,
      balance: account?.balance?.available,
      userData,
    }),
    [status.title, transfer_bulk, loaderState, description],
  );
};
