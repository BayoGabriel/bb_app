import { use_Analytics_Context_Modal_Handler } from "@/contexts/dashboard_context/analytics_context";
import { use_Global_State_Modal_Handler } from "@/contexts/general_context/Use_State_Modal_Hook";
import { useMemo } from "react";

const analytics_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const {  } =
    use_Analytics_Context_Modal_Handler();

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
    }),
    [status, setStatus, loaderRef, errorModalRef]
  );
};

export default analytics_model;
