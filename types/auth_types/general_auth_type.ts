import { ErrorStateType, modalRefSheet } from '../general_types/general_type';

export type otp_screen_params_type = {
  otpRef: string;
  phoneNumber: string;
  authType?: string;
  otp?: string;
  pin?: string;
  otpRefEmail?: string;
  otpEmail?: string;
  otpRefPhone?: string;
  otpPhone?: string;
  email?: string;
};

export interface general_checker_type {
  phoneNumber: string;
}

export interface manage_user_form_type {
  phoneNumber: string;
  email?: string;
  companyID?: string;
  accessLevel?: string;
}

export interface update_user_form_type {
  companyID: string;
  userID?: string;
  accessLevel?: string;
  status?: string;
}

export interface send_otp_type {
  phoneNumber: string;
  type: string;
  loaderRef: modalRefSheet;
  setStatus: ErrorStateType;
  errorModalRef: modalRefSheet;
  authType?: string;
  otpRefEmail?: string;
  otpEmail?: string;
  email?: string;
}

export interface otp_validation_type {
  otp: string;
  otpRef: string;
  phoneNumber: string;
  authType?: string;
}

export interface otp_validating_work_type {
  phoneNumber: string;
  type?: string;
  from?: string;
  email?: string;
}

export interface auth_type {
  phoneNumber: string;
  type?: string;
}

export interface login_type {
  pin: string;
  otpRef: string;
  phoneNumber: string;
  otp: string;
  isBiometric?: boolean;
}

export interface pin_type {
  setPin: (x: any) => void;
}
