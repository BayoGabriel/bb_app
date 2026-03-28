import { get_user_cashback_transaction } from "@/api/endpoints/auth_endpoints/general_auth_endpoints";
import { handle_user_mutation_error } from "@/helper_functions/general_helper_function/use_handle_user_mutation_error";
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from "@/types/general_types/general_type";
import { useQuery } from "@tanstack/react-query";

export const use_get_cashback_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string
) => {
  return useQuery({
    queryKey: ["get_cashback", companyID],
    enabled: !!companyID,
    queryFn: async () => {
      try {
        const { data } = await get_user_cashback_transaction(
          companyID as string
        );
        // console.log(data, "from service");
        if (!data) {
          throw new Error("Invalid API response");
        }
        const { limit, message } = data;

        if (message === "success") {
          return data.data;
        }

        return data.data; ;
      } catch (error) {
        handle_user_mutation_error(
          error as CustomAxiosError,
          setStatus,
          loaderRef,
          errorModalRef
        );
        return null;
      }
    },
  });
};
