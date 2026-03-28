import { use_set_payment_mutation } from "@/api/services/dashboard_services/collect_services/set_payment_services";
import {
  app_operational_screen_context_data,
  app_screen_context_data,
} from "@/contexts/context";
import { use_Security_Modal_Handler } from "@/contexts/dashboard_context/security_context";
import { use_Global_State_Modal_Handler } from "@/contexts/general_context/Use_State_Modal_Hook";
import { use_debounced_bill_amount_collect_validation } from "@/helper_functions/general_helper_function/use_debounced_bill_amount_collect_validation";
import { otp_validation_type } from "@/types/auth_types/general_auth_type";
import { otp_type } from "@/types/auth_types/sign_up_auth_types";
import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import send_otp_model from "../../auth_model/sign_up_auth_model/send_otp_model";

const reset_transaction_pin_model = () => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
  } = use_Global_State_Modal_Handler();

  const {
    set_transaction_indicator,
    resetStage,
    setResetStage,
    newTransactionPin,
    set_new_transaction_pin,
    confirm_transaction_pin,
    set_confirm_transaction_pin,
    currentPin,
    setCurrentPin,
    transactionSuccessModalRef,
    handleCloeSeTransactionSuccessModal,
    handleOpenTransactionSuccessModal,
  } = use_Security_Modal_Handler();

  const { otpRef, phoneNumber, authType } = app_screen_context_data();
  const { control, handleSubmit, formState } = useFormContext<otp_type>();
  const { on_validate_send_otp } = send_otp_model();

  const { account, companyID } = app_screen_context_data();

  const { operation_data } = app_operational_screen_context_data();

  const mutation = use_set_payment_mutation(
    setStatus,
    loaderRef,
    errorModalRef
  );

  const on_otp_validate = (data: otp_validation_type) => {
    loaderRef.current?.expand();

    const { otp, otpRef, phoneNumber, authType } = data;

    mutation.mutate({ otp, otpRef, phoneNumber, authType });
  };

  const { validateAmount } = use_debounced_bill_amount_collect_validation({
    operation_data,
    balance: account?.balance?.available,
    setStatus,
    set_transaction_indicator,
    setLoaderState,
  });

  const disableBtn =
    resetStage == "old"
      ? currentPin.length < 4
      : newTransactionPin.length < 4 &&
        newTransactionPin != confirm_transaction_pin;

  const submitPinReset = () => {
    resetStage == "old" ? setResetStage("new") : "";
  };

  const handle_form_submit = handleSubmit(
    (data: { otp: string }) => {
      on_otp_validate({
        ...data,
        otpRef,
        phoneNumber,
        authType,
      });
    },
    (errors) => {
      console.error("Validation errors:", errors);
    }
    // () =>
    //   router.push(
    //     "/dashboard/profile/security/change_passcode/security/Change_Password_Security"
    //   )
  );

  const handle_resend_otp = (type: string) => {
    on_validate_send_otp({
      phoneNumber,
      type: type,
      loaderRef,
      setStatus,
      errorModalRef,
      authType,
    });
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      resetStage,
      submitPinReset,
      set_confirm_transaction_pin,
      currentPin,
      setCurrentPin,
      disableBtn,
      transactionSuccessModalRef,
      otpRef,
      phoneNumber,
      authType,
      handle_form_submit,
      formState,
      control,
      handle_resend_otp,
    }),
    [
      status,
      validateAmount,
      resetStage,
      currentPin,
      newTransactionPin,
      confirm_transaction_pin,
    ]
  );
};

export default reset_transaction_pin_model;
