import { use_account_statement_query } from "@/api/services/dashboard_services/profile_services/account_statement_services/account_statement_mutation";
import { app_screen_context_data } from "@/contexts/context";
import { use_Account_Statement_Context_Modal_Handler } from "@/contexts/dashboard_context/account_statement_reports_context";
import { use_Global_State_Modal_Handler } from "@/contexts/general_context/Use_State_Modal_Hook";
import { useMemo } from "react";

const account_statement_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { userData, account } = app_screen_context_data();

  const {
    successVisible,
    setSuccessVisible,
    visible,
    setVisible,
    content,
    setContent,
    modalRef,
  } = use_Account_Statement_Context_Modal_Handler();

  const { data, isLoading, isError, refetch } = use_account_statement_query(
    setStatus,
    loaderRef,
    errorModalRef,
    userData?._id,
    content
  );
  //  const { data, isLoading, isError, refetch } = useNotificationQuery(
  //     setStatus,
  //     loaderRef,
  //     errorModalRef,
  //     userData?._id
  //   );
    console.log(`notif: ${data}`)
  const generateStatementRequest = async () => {
    loaderRef.current?.expand();

    const response = await refetch();

    loaderRef.current?.close();

    if (response.data) {
      setSuccessVisible(true);
    }
  };

  const statements = data ?? [];

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      statements,
      isLoading,
      isError,
      refetch,
      generateStatementRequest,
      setSuccessVisible,
      successVisible,
      visible,
      setVisible,
      content,
      setContent,
      modalRef,
    }),
    [status, statements, isLoading, isError, successVisible, visible, content]
  );
};

export default account_statement_model;
