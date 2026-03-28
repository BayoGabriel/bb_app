import profile_validation from '@/api/validations/dashboard_validations/profile_validations';
import {
  profile_address_verification_type,
  profile_bvn_verification_type,
  profile_document_verification_type,
  profile_email_verificaton_otp_type,
  send_email_otp_email_type,
} from '@/types/dashboard_types/profile_dashboard_view_types';
import { joiResolver } from '@hookform/resolvers/joi';
import { useForm } from 'react-hook-form';

export const use_profile_send_email_otp_form = () => {
  return useForm<send_email_otp_email_type>({
    resolver: joiResolver(profile_validation.send_email_otp),
  });
};

export const use_profile_verification_email_otp_form = () => {
  return useForm<profile_email_verificaton_otp_type>({
    resolver: joiResolver(profile_validation.otp_validation_checker),
  });
};

export const use_profile_bvn_verification_form = () => {
  return useForm<profile_bvn_verification_type>({
    resolver: joiResolver(profile_validation.check_bvn_details),
  });
};

export const use_profile_address_verification_form = () => {
  return useForm<profile_address_verification_type>({
    resolver: joiResolver(profile_validation.check_addres_details),
  });
};

export const use_profile_document_verification_form = () => {
  return useForm<profile_document_verification_type>({
    resolver: joiResolver(profile_validation.check_document_details),
  });
};
