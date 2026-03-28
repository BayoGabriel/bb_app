import { StyleProp, TextStyle } from 'react-native';

export interface payment_data_props {
  amount: number;
  description: string;
  currency: string;
  channel: string;
  companyID: string;
  regenerate_refetch?: any;
}

export interface cancel_payment_props {
  paymentReference: string;
  companyID?: string;
  handle_restart?: any;
  pause?: any;
}

export interface face_payment_props {
  paymentReference: string;
  companyID: string;
  type?: string;
  faceBase64Image?: string;
  pin?: string;
}

export interface pending_payment_double_text_props {
  title: string;
  value: string;
  value_styles?: StyleProp<TextStyle>;
}
