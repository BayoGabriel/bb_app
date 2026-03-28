import manage_users_validation from '@/api/validations/dashboard_validations/manage_users_validation';
import { manage_user_form_type } from '@/types/auth_types/general_auth_type';
import { joiResolver } from '@hookform/resolvers/joi';
import { useForm } from 'react-hook-form';

export const use_manage_users_form_handler = () => {
  return useForm<manage_user_form_type>({
    resolver: joiResolver(manage_users_validation.add_user),
  });
};
