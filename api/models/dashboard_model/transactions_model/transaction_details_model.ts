import { use_transfer_refund_services_mutation } from '@/api/services/dashboard_services/transaction_services/transfer_refund_services';
import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { use_Transactions_Details_Modal_Handler } from '@/contexts/dashboard_context/transaction_histor_details_context';
import { use_Transactions_Modal_Handler } from '@/contexts/dashboard_context/transactions_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import moment from 'moment';
import { useEffect, useMemo } from 'react';

const transactions_details_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const {
    openRefundModal,
    refundModal,
    closeRefundModal,
    photoModalRef,
    viewRef,

    send_receipt,
    set_send_receipt,
  } = use_Transactions_Modal_Handler();

  const { transaction, setTransaction } =
    use_Transactions_Details_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { params } = app_screen_extra_context_data();

  const receiver = transaction?.receiverMetaData;
  const bill = transaction?.billData;
  const source = transaction?.sourceMetaData;

  const formattedData = useMemo(() => {
    const isCreditTransaction = transaction?.entry === 'CREDIT';

    return {
      recipient_name: isCreditTransaction
        ? String(transaction?.senderName || '-').slice(0, 30)
        : String(receiver?.beneficiaryName || `Bold` || '-').slice(0, 30),

      recipient_account: isCreditTransaction
        ? String(transaction?.senderAccount || '-')
        : String(
            receiver?.bankName && receiver?.bankAccount
              ? `${receiver?.bankName} | ${receiver?.bankAccount}`
              : receiver?.bankName || '-',
          ).slice(0, 40),

      sender_name: isCreditTransaction
        ? String(source?.account_name || '-').slice(0, 30)
        : String(transaction?.senderName || '-').slice(0, 30),

      sender_account: isCreditTransaction
        ? String(source?.account_number || '-')
        : String(transaction?.senderAccount || '-'),

      source_account_name: String(source?.account_name || '-').slice(0, 30),
      source_account_number: String(source?.account_number || '-'),
      source_bank_name: String(source?.bank_name || '-'),

      transaction_type: String(transaction?.category || '-'),
      note: String(transaction?.comment || 'No note').slice(0, 50),
      fees_amount: String(transaction?.fee || 0),
      transaction_date: transaction?.timeStamp
        ? moment(transaction?.timeStamp).format('MMM DD, YYYY hh:mm A')
        : '-',
      txid: String(transaction?.TRANS_ID || '-').slice(0, 30),

      entry: transaction?.entry,
      amount: transaction?.amount,
      status: transaction?.status,
      cashback_earned: transaction?.cashBackEarned || 0,

      bill_type: bill?.billType || '-',
      meter_number: bill?.billerNumber || '-',

      recipient_mobile: bill?.phoneNumber || '-',
      network: bill?.network || '-',
      plan: bill?.plan || '-',
      phone_number: bill?.phoneNumber || '-',

      cable_type: bill?.cableType || '-',
      cable_number: bill?.smartCardNumber || '-',
      package: bill?.package || '-',
    };
  }, [transaction, receiver, bill, source]);

  useEffect(() => setTransaction(params), [params]);

  const mutation = use_transfer_refund_services_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    setTransaction,
    transaction,
  );

  const on_refund = () => {
    refundModal?.current?.close();

    setTimeout(() => {
      loaderRef.current?.expand();

      setTimeout(() => {
        const payload = {
          TRANS_ID: transaction?.TRANS_ID,
          paymentReference: transaction?.paymentReference,
          companyID,
        };

        mutation.mutate(payload);
      }, 100);
    }, 500);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      transaction,
      formattedData,
      on_refund,
      openRefundModal,
      refundModal,
      closeRefundModal,
      photoModalRef,
      viewRef,

      send_receipt,
      set_send_receipt,
    }),
    [status, formattedData, send_receipt],
  );
};

export default transactions_details_model;
