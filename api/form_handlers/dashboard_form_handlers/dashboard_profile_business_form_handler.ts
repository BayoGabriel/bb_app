import profile_business_validation from '@/api/validations/dashboard_validations/profile_business_validation';
import {
  profile_business_company_address_verification_model_type,
  profile_business_company_verification_model_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';
import { joiResolver } from '@hookform/resolvers/joi';
import { useForm } from 'react-hook-form';

export const use_profile_business_company_verification_form = () => {
  return useForm<profile_business_company_verification_model_type>({
    resolver: joiResolver(profile_business_validation.check_company_details),
  });
};

export const use_profile_business_company_address_verification_form = () => {
  return useForm<profile_business_company_address_verification_model_type>({
    resolver: joiResolver(
      profile_business_validation.check_company_address_details
    ),
  });
};
