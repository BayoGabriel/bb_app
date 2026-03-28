import { StyleProp, ViewStyle } from 'react-native';

export type Bank = {
  name: string;
  code: string | number;
};
export interface Send_Amount_Amount_And_Balance_Type {
  amount: any;
  params: any;
  validateAmount: any;
  set_amount: (x: any) => void;
  setLoaderModalIndicator: (x: boolean) => void;
  balance: number | string;
}

export interface transfer_validation_type {
  accountNumber: string;
  bankCode: string;
  isBoldAccount: boolean;
  refetch?: any;
}

export interface transfer_beneficiary_checker_type {
  category: string;
  accountNumber: string;
}

export interface transfer_beneficiary_add_type {
  accountNumber?: string;
  category: string;
  tag: string;
  bankAccount?: string;
  bankCode?: string;
  bankName?: string;
}

export interface transfer_payout_payment_payload_type {
  receiverAccount?: string;
  bankAccount?: string;
  bankName?: string;
  beneficiaryName?: string;
  currency: string;
  amount: number;
  comment: string;
  category: string;
  companyID?: string;
  isBold?: boolean;
  bankCode?: string;
  isFacePay?: boolean;
  dataDiscountApplied?: boolean;
  encryptedAccountNumber?: any;
}

export interface beneficiary_and_component_props {
  storageName?: string;
  beneficiary_data: any[];
  benficiaryRemoveRef: React.RefObject<any>;
  set_remove_beneficiary: (x: any) => void;
  beneficiary_list_loader?: boolean;
  recent_transaction?: boolean;
  onPress?: (item: any) => void;
  path?: any;
}

export interface bank_list_item {
  name: string;
  bankCode: string;
}

export interface bank_data_list_modal_build_props {
  title?: string;
  data: bank_list_item[];
  onDismiss?: () => void;
  modalRef: React.RefObject<any>;
  onSelect: (item: bank_list_item) => void;
  placeholder?: string;
  snap_point?: string;
}

export interface add_payment_group_modal_props {
  addPaymentRef: React.RefObject<any>;
  onSubmit: () => void;
  onDismiss?: () => void;
  handleGroupName: (x: any) => void;
  name: any;
}

export interface bulk_adding_group_props {
  groupName?: string;
  companyID?: string;
}

export interface bulk_delete_group_props {
  groupID?: string;
  accountID?: string;
  amount?: number;
  callback?: () => void;
}

export interface bulk_adding_account_details_props {
  accountName: string;
  groupID: string;
  accountNumber: string;
  bankCode: string;
  bankName: string;
  isBoldAccount: boolean;
  amount: number;
  companyID: string;
  handle_clear_salary_details?: () => void;
}

export interface bulk_payment_transfer_props {
  companyID: string;
  groupIDsArray: string[];
  category: string;
  isBold: boolean;
  currency: string;
  comment: string;
}

export interface bulk_transfer_header_props {
  title: string;
  listTitle?: string;
  hasBulkItems?: boolean;
  onClearAll?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

export interface empty_bulk_state_props {
  message: string;
  buttonTitle: string;
  onPress: () => void;
  buttonColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export interface reusable_bulk_list_props<T> {
  data: T[];
  loading?: boolean;
  renderItem: any;
  addButtonTitle?: string;
  onAddPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  showAddButton?: boolean;
}

export type Account = {
  amount: number | string;
};

export type Item = {
  accounts?: Account[];
};

export interface account_type_button_selected_props {
  transfer_type_details: { title: string }[];
  button_title: string;
  set_button_title: (x: string) => void;
  handle_reset_time?: () => void;
}
