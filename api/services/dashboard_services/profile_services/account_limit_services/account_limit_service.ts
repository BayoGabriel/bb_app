import { get_account_limit_endpoint } from "@/api/endpoints/auth_endpoints/general_auth_endpoints";
import { handle_user_mutation_error } from "@/helper_functions/general_helper_function/use_handle_user_mutation_error";
import {
  CustomAxiosError,
  ErrorStateType,
  modalRefSheet,
} from "@/types/general_types/general_type";
import { useQuery } from "@tanstack/react-query";

export const use_account_limit_query = (
  setStatus: ErrorStateType,
  loaderRef: modalRefSheet,
  errorModalRef: modalRefSheet,
  companyID: string,
  accountID: string
) => {
  return useQuery({
    queryKey: ["account_limit", companyID, accountID],
    queryFn: async () => {
      try {
        const response = await get_account_limit_endpoint(companyID, accountID);
        const { message, data } = response.data;

        if (message !== "success") {
          return null;
        }

        return {
          account: data.account,
          accountTier: data.accountTier,
          tiers: data.tiers,
        };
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
