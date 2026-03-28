import general_auth_validation from '@/api/validations/auth_validations/general_auth_validations';
import { general_checker_type } from '@/types/auth_types/general_auth_type';
import { otp_type } from '@/types/auth_types/sign_up_auth_types';
import { joiResolver } from '@hookform/resolvers/joi';
import { useForm } from 'react-hook-form';

export const use_phone_number_checker_form = () => {
  return useForm<general_checker_type>({
    resolver: joiResolver(general_auth_validation.check_user_exist),
  });
};

export const use_otp_form_handlers = () => {
  return useForm<otp_type>({
    resolver: joiResolver(general_auth_validation.otp_validation_checker),
  });
};
