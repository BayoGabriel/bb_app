import { JSX, ReactNode } from 'react';
import { Control } from 'react-hook-form';
import { ImageStyle, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { modalRefSheet } from '../general_types/general_type';

export interface icon_text_block_props {
  Image: any;
  title?: string;
  message?: string;
  containerStyle?: object;
  iconStyle?: object;
  titleStyle?: object;
  messageStyle?: object;
}
export type limit_row_type = {
  label: string;
  value: string;
  highlight?: boolean;
  limit_title_style?: any;
  limit_description_style?: any;
};
export type tier_header_type = {
  tier: number;
  completed: boolean;
};
export interface account_details_type {
  src: any;
  name: string;
  setModalCurrency?: () => void;
  handlePress?: any;
  amount: number;
  account_number: number;
  icon?: boolean;
  image?: boolean;
}

export interface cashback_heading_type {
  balance: number;
  handle_claim: () => void;
}

export type segmented_toggle_props = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
};
export interface overview_payment_type {
  title?: any;
  total_inflow: number;
  total_outflow: number;
  pending?: number;
  net_balance?: number;
  net?: boolean;
}

export interface action_button_types {
  status?: string;
  onRegenerate?: () => void;
  onCancelOrDone?: () => void;
  disable_cancel: boolean;
  disable_send: boolean;
}

export interface transcation_item_type {
  isBold: boolean | undefined;
  _id: string | number | (string | number)[] | null | undefined;
  billData: any;
  timeStamp: string | number | Date;
  receiverMetaData: any;
  title: string;
  date: string;
  amount: string;
  status: string;
  image?: any;
  symbol?: string;
  entry: 'CREDIT' | 'DEBIT';
  category?: string;
}

export interface recent_activity_type {
  data: transcation_item_type[];
  preview?: boolean;
  loading?: boolean;
  loadmore?: any;
  refresh?: any;
  refList?: any;
  referesh_pull_transactionH_history?: () => void;
  Load_more_transactions?: () => void;
  default_company?: any;
}

export interface create_business_card_props {
  title: string;
  description: string;
  route: any;
  button_title?: string;
}

export interface kyc_completion_type {
  progress?: number;
  onPress?: () => void;
}

export interface filter_card_type {
  onPress: () => void;
  title: string;
  cardContainer?: any;
  textStyle?: any;
}
export interface app_cickable_type {
  text: any;
  Icon: ReactNode;
  containerStyle?: any;
  textStyle?: any;
  iconWrapperStyle?: any;
  onPress: () => void;
}
export interface transaction_detail_header {
  data: any;
  image: any;
  price: string;
  status: string;
  date: string;
  entry?: 'CREDIT' | 'DEBIT';
  symbol?: string;
}
export interface transaction_history_card_types {
  image?: any;
  imageContainerStyle?: object;
  imageStyle?: object;
  iconWrapperStyle?: any;
  title: string;
  date: string;
  amount: string;
  status: string;
  descriptiontitle?: object;
  containerStyle?: object;
  descriptionStyle?: object;
  descriptionAmount?: object;
  detailsContentStye?: object;
  addedTextStyle?: object;
  textStatusStyle?: object;
  onPress?: () => void;
  symbol?: string;
  imageTransaction?: any;
  imageTransaction_function?: any;
  entry?: any;
  entryState?: any;
}
export interface detail_label_interface {
  title: string;
  subtitle?: string;
  rowContainer?: any;
  titleStyle?: any;
  subtitleStyle?: any;
  formatter?: any;
  currency?: string;
  subtitle_sign?: string;
  sign?: boolean;
}
export interface transfer_transaction_receipt_type {
  data: {
    label?: string;
    description?: string;
    type?: string;
    bank?: string;
    sender?: string;
  }[];
  details?: any;
  sliceData: (x: any) => string;
}
export interface transfer_history_detailstype {
  details: any;
  sliceData: any;
  notify: any;
  reciept: boolean;
}
export type payment_detail_item = {
  label: string;
  value: any;
  currency?: any;
  type?: any;
};

export interface payment_detail_card_type {
  details: payment_detail_item[];
  second_details?: payment_detail_item[];
  title?: string;
}
export interface add_member_type {
  submitOfficeSalary: any;
  bulkTo: any;
  bank: any;
  handleOpenBankModal: any;
  bank_list_loader: any;
  handleChangeText: (x: string) => void;
  transfer_resolvered_beneficiary: any;
  resovled_account_number: string;
  amount: string;
  onChangeTextAmount: (x: string) => void;
  loader?: boolean;
  handle_toggle: () => void;
  transfer_indicator: string;
  handle_transfer_indicator: (x: string) => void;
  on_open_contact_list?: () => void;
}

export interface add_member_main_type extends add_member_type {
  officeSalaryRef: any;
  onDismiss: any;
}
export interface transaction_pin_type {
  transactionPinRef: any;
  onDismiss: any;
}

export interface bulk_office_toggle_props {
  handle_toggle: () => void;
  bulkTo: boolean;
}
export interface add_payment_group_props {
  addPaymentRef: any;
  onSubmit: any;
  onDismiss: any;
  handleGroupName: any;
  officeSalary: any;
}
export interface detele_type {
  closeDeleteModal: any;
}
export interface two_icons_types {
  firstText: string;
  secondText: string;
  icon: ReactNode;
  icon2: ReactNode;
  text_label?: boolean;
  firstTextStyle?: StyleProp<TextStyle>;
  secondTextStyle?: StyleProp<TextStyle>;
  customestyle?: StyleProp<ViewStyle>;
}
export interface image_scanner_props {
  onCapture: () => void;
  Top_Component?: any;
  zoom?: number;
  setZoom?: (value: number) => void;
}
export interface payment_status_card_type {
  status:
    | 'active'
    | 'expired'
    | 'processing'
    | 'failed'
    | 'successful'
    | 'cancelled';
}
export interface qr_code_tyle {
  data: string;
}
export interface merchant_card_type {
  name: string;
  account: string;
  amount: number;
  order_Id: string;
  logo: any;
  image?: boolean;
  custom?: boolean;
  style?: StyleProp<ViewStyle>;
  company_name?: string;
}
export interface manage_business_modal_single_type {
  number: number;
  name: string;
  balance?: string;
}
export interface manage_business_modal_type {
  businesses?: manage_business_modal_single_type[];
  handle_select_company: (x: any) => void;
  handle_manage_business: () => void;
  selected_business: any;
  default_business?: any;
  loaderState?: boolean;
}
export interface bank_account_card_types {
  account_number: number;
  bank_name: string;
  account_name: string;
  logo: any;
  bank_icon: any;
  company_name?: any;
  image?: any;
}
export interface action_link_type {
  firstText: string;
  secondText: string;
  icon: React.ReactNode;
  onPress: () => void;
}
export interface transfer_history_details_type {
  details: any;
  sliceData: any;
  notify: any;
  reciept: boolean;
}

export interface send_money_itme_props {
  icon: any;
  title: string;
  tag?: string;
  onPress: () => void;
  image?: boolean;
  style?: StyleProp<ViewStyle>;
  menuLeftContainer?: StyleProp<ViewStyle>;
  leadingStyle?: StyleProp<ImageStyle>;
  trailingIcon?: boolean;
  trailingStyle?: StyleProp<ImageStyle>;
}
export interface verification_fallback_messageProps {
  titleText?: string;
  descriptionText?: string;
  noteText?: string;
  ImageComponent?: React.ReactNode;
}

export interface top_profile_props {
  loading?: any;
  setCode: any;
  optPin: any;
  name?: string;
}

export interface account_menu_item_props {
  Icon: any;
  title: string;
  tag?: string;
  balance?: string;
  press: () => void;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  menuLeftContainer?: StyleProp<ViewStyle>;
  leadingStyle?: StyleProp<ImageStyle>;
  TrailingIcon?: any;
  trailingIcon?: boolean;
}

export interface text_with_props {
  text: any;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  Icon: React.ReactNode;
}

export interface overview_card_extention_props {
  setModalCurrency?: (currency: string) => void;
  selectedCurrency: string;
  openQrCodeScanner?: () => void;
  loading?: boolean;
  balance: string;
  income: string;
  pendingPayments: string;
  iconSource?: any;
  containerStyle?: StyleProp<ViewStyle>;
  Icon_Function?: any;
}

export interface overview_available_balance_props {
  loading?: boolean;
  balance: string;
  containerStyle?: StyleProp<ViewStyle>;
  secondTextStyle?: StyleProp<TextStyle>;
}

export interface overview_currency_switcher_with_scanner_props {
  setModalCurrency?: (currency: string) => void;
  selectedCurrency: string;
  openQrCodeScanner?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  iconSource?: any;
  icon_funct?: boolean;
  Icon_Function?: any;
}

export interface income_and_payments_props {
  loading?: boolean;
  income?: string;
  pendingPayments?: string;
  containerStyle?: StyleProp<ViewStyle>;
  textStyles?: {
    firstTextStyle?: StyleProp<TextStyle>;
    secondTextStyle?: StyleProp<TextStyle>;
  };
}

export interface account_tier_display_type {
  progress_counter: number;
}
export interface single_payment_group_Props extends income_and_payments_props {
  title: string;
  amount: string;
  beneficiaries: string;
  openDeleteModal?: any;
  handleOpenOfficeSalary?: any;
  openEditModal?: any;
}
export interface row_label_props {
  title: string;
  Icon?: any;
  let_icon?: boolean;
  right_arrow?: boolean;
}

export interface logout_app_type {
  setOpenLogout: (x: boolean) => void;
}

interface MenuItem {
  name: string;
  icon: any;
  route: string;
}

export interface settings_menu_list_props {
  data: any[];
  onItemPress: (route: string) => void;
  logoutComponent?: JSX.Element;
}

export interface verification_list_renderer_props {
  verifyState?: Record<string, boolean>;
  excludeKeys?: string[]; // To dynamically exclude certain verification types
  verificationMap: Record<string, { title: string; image: any }>;
}

export interface tier_increamental_level_type {
  progress_counter: number;
}

export interface privacy_modal_interface {
  ComponentStyle?: any;
  type?: string;
  onPress?: () => void;
  onClear?: () => void;
  uri: string;
  onDismiss?: () => void;
  modalRef: modalRefSheet;
}

export interface otp_resend_component_props {
  control: Control<any>;
  seconds: any;
  onResend: () => void;
}

export interface otp_resend_adv_component_props {
  control: Control<any>;
  seconds: any;
  onResend: (x: string, y: string, z: string) => void;
  isRunning: any;
  voice_call: any;
  email: string;
  loaderState: boolean;
  onOpenOptions: () => void;
}

export interface date_picker_actions_props {
  onCancel: () => void;
  onConfirm: () => void;
  cancelText?: string;
  confirmText?: string;
}

export interface date_picker_modal_props {
  getDateOne?: string;
  setShowDateIndicator: (value: string) => void;
  setOpen: (value: boolean) => void;
  onClear: () => void;
  onConfirm?: (date?: string, formattedDate?: string) => void;
  sendDateOne?: string;
}

export interface date_selector_props {
  label: string;
  selectedDate?: string;
  onOpen: () => void;
}

export interface date_picker_card_props {
  getDateOne?: string;
  setShowDateIndicator: (value: string) => void;
  setOpen: (value: boolean) => void;
  onConfirm?: (date?: string, formattedDate?: string) => void;
  sendDateOne?: string;
}

export interface search_input_selection_props {
  placeholder: string;
  value: string;
  onChangeText: any;
  style?: any;
}

export interface business_type_item_props {
  item: any;
  onPress: (x: any) => void;
  style?: any;
}

export interface banner_infetace {
  leadingIcon?: boolean;
  trailingIcon?: boolean;
  title: string;
  desciption?: string;
  titleColor?: string;
  desciptionBackgroundColor?: string;
  containerBackgroundColor?: string;
  leadingIconBackgroundColor?: string;
  trailingIconBackgroundColor?: string;
  justifyContentOff?: boolean;
  descriptionStyle?: any;
}

export interface image_And_text_and_icon_props {
  name?: string;
  index?: any;
  Icon?: any;
  onPress?: any;
  icon?: boolean;
}

export interface app_double_edge_props {
  title?: string;
  onPress?: () => void;
  icon_arrow?: boolean;
}

export interface contact_list_container_type {
  pattern: boolean;
  name?: string;
  firstName?: string;
  number?: string;
  getUserDetails?: () => void;
  sendUserInvite?: () => void;
}

export interface app_image_with_content_type {
  image?: any;
  title: string;
  content: string;
  contentDetails?: any;
  contentDetailsWrapper?: any;
  contentDetailsImage?: any;
  contentDetailsTextContainer?: any;
  contentDetailsTextOne?: any;
  contentDetailsTextTwo?: any;
  textImage?: boolean;
  icon?: any;
}

export interface wallet_max_container_type {
  onPress?: () => void;
  details: string;
  text?: string;
  maxContainer?: any;
  max?: boolean;
}

export interface currency_formatter_type {
  value?: any;
  currency?: string;
  textStlyes?: any;
}

export interface number_formattered_pecentage_type {
  value?: any;
  symbol?: string;
  textStlyes?: any;
  decimal?: any;
}

export interface get_comfirmation_container_type {
  Image_Icon: any;
  imageContainerStyle?: object;
  Icon: ReactNode;
  iconWrapperStyle?: any;
  amountAvailable?: string;
  content?: string;
  title: string;
  descriptiontitle?: object;
  descriptionAmountStyle?: object;
  containerStyle?: object;
  descriptionStyle?: object;
  sepertor?: any;
  symbol?: string;
  amount?: any;
  disabled?: boolean;
  onpress?: any;
}

export interface discount_application_type {
  AppLyClick?: () => void;
  ApplyImage: any;
  title: string;
  deletes?: boolean;
  deleteContainerStyle?: any;
  widget?: any;
  image_value?: boolean;
}

export interface app_toggle_switcher_type {
  disableMainContainer?: true;

  isEnabled?: boolean;
  toggleSwitch?: () => void;
}

export type discount_toggle_card_props = {
  isLoading?: boolean;
  image: any;
  title: string;
  discount?: boolean;
  setDiscount?: (value: boolean) => void;
  onRefetch?: () => void;
  image_value?: boolean;
};

export type amount_row_props = {
  billsType?: boolean;
  icon?: React.ReactNode;
  image?: any;
  amount: number;
  subAmount?: number;
  discount?: boolean;
  symbol: string;
};

export interface beneficiary_props {
  isLoading: boolean;
  beneficiaryData: any[];
  onPressMethod?: (x: any) => void;
  onPress?: (x: any) => void;
  search_state?: boolean;
}

export type send_amount_recipient_account_props = {
  icon: ReactNode;
  accountName: string;
  accountDetails: string;
  showTextImage?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  contentDetailsStyles?: StyleProp<ViewStyle>;
  contentDetailsWrapperStyles?: StyleProp<ViewStyle>;
  contentDetailsTextOne?: StyleProp<TextStyle>;
  contentDetailsTextTwo?: StyleProp<TextStyle>;
};

export interface verify_bold_icon_props {
  image: any;
  styles: any;
}

export type recent_interface = {
  storageName?: string;
};

export interface delete_modal_reusable_build_props {
  closeDeleteModal?: () => void;
  onPress?: () => void;
  color?: string;
  title?: string;
  sub_title?: string;
  firstText?: string;
  secondText?: string;
  size?: string;
  titleColor?: string;
  info_icon?: boolean;
}

export type beneficiary_item_list_props = {
  item: any;
  tag?: string;
  category?: string;
  onPress?: () => void;
  onPress_Top: () => void;
  textImage?: boolean;
  icon?: any;
  queryId?: string;
  queryParam?: any;
};

export interface face_pay_pin_type {
  pin: string;
  name: string;
  accountNumber: string;
  image?: any;
}

export interface current_tier_props {
  on_verification: () => void;
  tier?: any;
}

export interface profile_initial_avatar_props {
  value: string;
  onPress?: () => void;
  subtitle?: string;
  containerStyle?: StyleProp<ViewStyle>;
  avatarStyle?: StyleProp<ViewStyle>;
  textStyle?: any;
  subtitleStyle?: any;
  logo?: boolean;
  src?: any;
}

export interface view_more_button_props {
  title: string;
  onPress: () => void;
}

export type search_input_props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  leftIcon?: React.ReactNode;
};

export type tab_item = {
  label: string;
  value: string;
};

export type segmented_tabs_props = {
  tabs: tab_item[];
  selectedIndex: number;
  onTabPress: (item: tab_item) => void;
  containerStyle?: StyleProp<ViewStyle>;
  activeTabStyle?: StyleProp<ViewStyle>;
  inactiveTabStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};
