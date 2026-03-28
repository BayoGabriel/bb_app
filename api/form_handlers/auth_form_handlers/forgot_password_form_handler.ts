import { joiResolver } from "@hookform/resolvers/joi";
import { useForm } from "react-hook-form";
import { otp_validation_main_type } from "@/types/auth_types/sign_up_auth_types";
import general_auth_validation from "@/api/validations/auth_validations/general_auth_validations";
import { otp_validation_type } from "@/types/auth_types/general_auth_type";

export const useEmailOtpValidationForm = () => {
  return useForm<otp_validation_main_type>({
    resolver: joiResolver(general_auth_validation.otp_validation_checker),
  });
};
  
export const usePhoneOtpValidationForm = () => {
  return useForm<otp_validation_type>({
    resolver: joiResolver(general_auth_validation.phone_otp_validation_checker),
  });
};