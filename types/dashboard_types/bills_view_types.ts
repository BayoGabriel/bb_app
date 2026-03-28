import { modalRefSheet } from '../general_types/general_type';

export interface bills_Info_banner_props {
  backgroundColor?: string;
  titleColor?: string;
  leadingIcon?: boolean;
  leadingIconBackgroundColor?: string;
  justifyContentOff?: boolean;
  containerStyle?: object;
}

interface bill_screen_item {
  icon: any;
  name: string;
  route: () => void;
}

interface bill_tv_screen_item {
  icon: any;
  title: string;
  route: () => void;
}

export interface render_bill_screen_items_props {
  data: bill_screen_item[];
  containerStyle?: object;
}

export interface render_bill_tv_screen_items_props {
  data: bill_tv_screen_item[];
  containerStyle?: object;
}

export interface bill_airtime_phone_number_contact_section_props {
  networkRef: modalRefSheet;
  contactModalRef: modalRefSheet;
  selected_network: any;
  airtime_loader: boolean;
  getContacts?: () => Promise<void>;
  phone_number: string;
  handleInput: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  show_label?: boolean;
  handle_route: () => void;
}

export interface bills_amount_center_amount_keypad_props {
  amount: any;
  params?: any;
  validateAmount: any;
  set_amount: (x: any) => void;
  setLoaderModalIndicator: (x: boolean) => void;
  balance: number | string;
}

export interface bills_amount_center_amount_description_balance_type {
  inputValue: any;
  params: any;
  balance: number | string;
}

export interface bills_amount_center_button_type {
  transaction_indicator: boolean;
  handlePreview: () => void;
  amount: any;
  loaderState?: any;
}

export interface bill_payment_payload {
  serviceID: string;
  billerNumber: string;
  serviceCategrory: string;
  variationCode: string;
  billType: string;
  amount: number;
  category: string;
  accountNumber: string;
  companyID: string;
  dataDiscountApplied?: boolean;
}

export interface bill_beneficiary_payload {
  serviceID: string;
  billerNumber: string;
  billType: string;
  refched?: any;
}

export interface simple_payload {
  amount: number;
  category: string;
}

export type data_purchase_form_props = {
  phone_number: string;
  handleInput: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  isLoading: boolean;
  selectedNetwork?: any;
  showLabel?: boolean;
  maxLength?: number;
  getContacts?: () => Promise<void>;
  contactModalRef: React.RefObject<any>;
  loaderDataState?: boolean;
  selectedNetworkData?: any;
  networkRef: React.RefObject<any>;
  networkDataRef: React.RefObject<any>;
  handleSubmit: () => void;
};

export type tv_purchase_form_props = {
  card_number: string;
  handleInput: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  isLoading: boolean;
  selected_tv?: any;
  tvDataRef: React.RefObject<any>;
  loaderDataState?: boolean;
  handleSubmit: () => void;
  show_label?: boolean;
  set_remove_beneficiary: (x: any) => void;
  benficiaryRemoveRef: React.RefObject<any>;
  beneficiary_list: any;
  beneficiary_list_loader?: boolean;
  handle_router_beneficiry_to_transfer: (x: any) => void;
};

export type power_purchase_form_props = {
  power_number: string;
  handleInput: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  isLoading: boolean;
  selected_power?: any;
  powerDataRef: React.RefObject<any>;
  loaderDataState?: boolean;
  handleSubmit: () => void;
  show_label?: boolean;
  setSelectedId?: any;
  selectedId?: any;
  radioButtons?: any;
  set_remove_beneficiary: (x: any) => void;
  benficiaryRemoveRef: React.RefObject<any>;
  beneficiary_list: any;
  beneficiary_list_loader?: boolean;
  handle_router_beneficiry_to_transfer: (x: any) => void;
};
