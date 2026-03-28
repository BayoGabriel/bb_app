export interface otp_type {
  otp: string;
}

export interface set_pin_confirmation_type {
  pin: string;
  otp: string;
  otpRef: string;
  phoneNumber: string;
  countryCode?: string;
}
export interface otp_validation_main_type {
  phoneNumber?: string;
  otpRefEmail?: string;
  otpRefPhone?: string;
  otpEmail?: string;
  otpPhone?: string;
  pin?: string;
  authType?: string;
  otpRef?: string;
  email?: string;
  otp?: string;
  oldPin?: string;
}

export interface Sign_in_Type {
  phoneNumber: string;
  type: string;
}
