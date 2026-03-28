import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import moment from 'moment';
import { useEffect, useMemo } from 'react';
// import NfcManager, { Ndef, NfcTech } from 'react-native-nfc-manager';

const scan_to_pay_prepare_data_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderDataState,
    setLoaderDataState,
  } = use_Global_State_Modal_Handler();

  const {
    payment_state,
    set_payment_state,
    set_time_management,
    set_check_for_expired,
  } = use_Scan_To_Pay_Context_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const { paymentReference, expires_at } = params;

  useEffect(() => {
    const expiresAt = moment(expires_at);

    const now = moment();

    const isExpired = now.isAfter(expiresAt);

    if (isExpired) {
      set_check_for_expired(true);
    } else {
      set_check_for_expired(false);
    }

    set_time_management(expiresAt?.toDate());

    set_payment_state(params);

    setTimeout(() => {
      setLoaderDataState(false);

      // sendPayment(params);
    }, 2000);
  }, [paymentReference, loaderDataState]);

  // async function sendPayment(data: any) {
  //   await NfcManager.start();
  //   await NfcManager.requestTechnology(NfcTech.Ndef);

  //   const payload = JSON.stringify({
  //     amount: 5000,
  //     currency: 'NGN',
  //     txRef: 'TX12345',
  //   });

  //   const bytes = Ndef.encodeMessage([Ndef.textRecord(payload)]);

  //   await NfcManager.writeNdefMessage(bytes);
  //   await NfcManager.cancelTechnologyRequest();
  // }

  // async function sendPayment(data: any) {
  //   try {
  //     await NfcManager.start();

  //     await NfcManager.requestTechnology(NfcTech.Ndef);

  //     const bytes = Ndef.encodeMessage([Ndef.textRecord(data)]);

  //     // ✅ THIS is the correct call
  //     await NfcManager.ndefHandler.writeNdefMessage(bytes);
  //   } catch (e) {
  //     console.warn('NFC write error', e);
  //   } finally {
  //     NfcManager.cancelTechnologyRequest();
  //   }
  // }

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      payment_state,
      loaderDataState,
    }),
    [status?.title, payment_state, loaderDataState],
  );
};

export default scan_to_pay_prepare_data_model;
