import { ReactNode } from 'react';
import { Control } from 'react-hook-form';
import {
  ImageStyle,
  KeyboardTypeOptions,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';

export interface click_to_copy_text_component_type {
  title: string;
  subtitle: string;
  onPress: () => void;
  txIdWrapperTitle?: any;
  txIdWrapperContent?: any;
  txIdWrapperContentTitle?: any;
  txIdWrapperContentIconBody?: any;
  txIdWrapperContentIcon?: any;
  txIdWrapperStyle?: any;
}
export interface transactionIcon_type {
  category: any;
  categroyImage?: any;
  categoryState?: string;
  transferIndicator?: boolean;
}

export interface payment_status_content_type {
  status: string;
  time?: string;
}
export interface otp_input_props {
  control_name?: any;
  secureTextEntry?: boolean;
  type?: string;
  number?: number;
  control?: Control<any>;
  code?: any;
  setCode?: (x: any) => void;
  styles?: any;
}
export interface Single_Group_Overview_Props {
  amount: string;
  name: string;
  openDeleteModal: () => void;
}
export interface Custom_Keyboard_Props {
  /**
   * Callback function to handle key presses.
   * @param key - The key pressed on the custom keyboard.
   */
  emptyButton?: boolean;
  onFinger?: any;
  dot?: boolean;
  setPin: (x: any) => void;
}

export interface icon_main_button_props {
  title: string;
  onPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconStyle?: StyleProp<ImageStyle>;
  disabled?: boolean;
  icon?: boolean;
}

export interface app_text_column_wrapper_type {
  firstText: string;
  secondText: any;
  containerStyle?: object;
  firstTextStyle?: object;
  secondTextStyle?: object;
  loading?: boolean;
  loaderWidth?: any;
  loaderHeight?: any;
  children?: any;
  text_label?: boolean;
}

export interface switch_props {
  setModalCurrency?: any;
  selectedCurrency?: any;
}

export interface get_comfirmation_container_type {
  image: any;
  imageContainerStyle?: object;
  imageStyle?: object;
  Icon?: ReactNode;
  iconWrapperStyle?: any;
  amountAvailable?: string;
  content?: string;
  title: string;
  descriptiontitle?: object;
  descriptionAmountStyle?: object;
  containerStyle?: object;
  descriptionStyle?: object;
  hasImage?: boolean;
  detailsContent?: any;
  onpress?: any;
  hasIcon?: boolean;
}

export interface aligned_buttom_button_type {
  onPress?: () => void; // Callback function triggered on button press
  title?: string; // Text displayed on the button
  disable?: boolean;
  buttonLoading?: boolean;
  backgroundColor?: string;
  buttonWrapperStyle?: any;
}

export interface verification_list_interface {
  title?: string;
  Image?: any;
  icon?: any;
}

export interface app_input_text_type {
  title: string;
  containerStyle?: object;
  titleStyle?: object;
  placehoder?: string;
  inputStyle?: object;
  canEdit?: boolean;
  keyboardType?: KeyboardTypeOptions;
  control?: Control<any>;
  name: string;
  maxLength?: number;
}

export interface label_input_selector_interface {
  label?: string;
  value?: string;
  error?: string;
  disabled?: boolean;
  clearError?: () => void;
  setShowModal?: any;
  inputStyle?: any;
  onSelect?: any;
  placeholder?: string;
  hiddleForwardIcon?: boolean;
  logo?: any;
  selectContainerStyle?: any;
  child?: any;
}

export interface circle_interface {
  color?: string;
  size?: number;
  image?: any;
}

export type list_menu_type = {
  title?: string;
  topLabel?: string;
  hasPlaceHolderImage?: boolean;
  placeHolderImage?: any;
  style?: any;
  onPress?: any;
  rightStyle?: any;
  icon?: any;
  menuTitleColor?: any;
};

export interface business_details_form_advanced_alternative_props {
  companyRegDate?: string;
  companyName?: string;
  companyRegNo?: string;
  companyRegType?: string;
  companyPhoneNumber?: string;
  companyEmail?: string;
  companyCategory?: string;
}

export interface banner_interface {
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

export interface balance_currency_component_type {
  currency?: string;
  switchDetailsTextContainer?: any;
  currencyTitle?: string;
  balance?: string;
  onPress?: () => void;
  indicatorshow?: boolean;
  component?: boolean;
  componentItem?: any;
}
export interface App_Toggle_Type {
  disableMainContainer?: true;

  isEnabled?: boolean;

  toggleSwitch?: () => void;
}
export interface verify_pin_type {
  pin: number;
}
export interface single_account_type {
  style?: {
    container?: string;
  };
  id: string;
  isEditing: any;
  number: string;
  name: string;
  amount: string;
  openDeleteModal: any;
  bank: string;
  handle_select_account_for_edit: () => void;
  on_update_account: () => void;
  get_account_id?: any;
  onChangeTextAmount: (x: any) => void;
  edit_amount: string;
}
export interface edit_payment_type {
  data: any[];
  control?: any;
  title: string;
  officeSalaryRef: any;
  isEditing: any;
  openDeleteModal: any;
  handle_select_account_for_edit: (x: any) => void;
  on_update_account: () => void;
  get_account_id?: any;
  onChangeTextAmount: (x: any) => void;
  edit_amount: string;
}
export interface app_text_input_field_type {
  title: string;
  containerStyle?: object;
  titleStyle?: object;
  placehoder?: string;
  inputStyle?: object;
  canEdit?: boolean;
  keyboardType?: KeyboardTypeOptions;
  maxLenght?: number;
  control_name?: string;
  control?: Control<any>;
  value?: string;
  handleChangeText?: (value: string) => void;
  pasted?: boolean;
  onPress?: () => void;
  Icon?: any;
  loader?: boolean;
}
export type get_banks_label_type = {
  setShowModal: () => void;
  isLoading?: boolean;
  bank: { name: string; bankCode: string | number; logoImage?: string };
};
export interface custom_keyboard_props {
  emptyButton?: boolean;
  onFinger?: any;
  dot?: boolean;
  setLoaderModalIndicator: (x: boolean) => void;
  value: string;
  setValue: (x: string) => void;
  debounced?: any;
}

export type use_keypad_options = {
  key: any;
  maxDecimals?: number;
  value: string;
  setValue: (val: string) => void;
  onChange: (val: string | number) => void;
  setLoader: (x: boolean) => void;
};

export interface reusable_button_with_animation_props {
  buttonTitle: string;
  transaction_indicator: boolean;
  handlePress: () => void;
  animationStyle: any;
  buttonStyle?: any;
  amount?: any;
}

export type row_item_props = {
  keyProp: string | number; // renamed from "key" (reserved in React)
  title: string;
  state: string | number;
  currency?: string;
  num?: boolean;
  green?: boolean;
  red?: boolean;
  styles: {
    row: StyleProp<ViewStyle>;
    titleWrapper: StyleProp<ViewStyle>;
    titleText: StyleProp<TextStyle>;
    descriptionWrapper: StyleProp<ViewStyle>;
    descriptionText: StyleProp<TextStyle>;
    indicatorWrapper: StyleProp<ViewStyle>;
  };
  numTitle?: string | number;
};

export type add_funds_toggle_props = {
  amountValue: any;
  onAddPress?: () => void;
  styles: {
    iconButton: StyleProp<ViewStyle>;
    iconText: StyleProp<TextStyle>;
    checkedCircle: StyleProp<ViewStyle>;
  };
};

export interface select_item_interface {
  label?: string;
  value?: string;
  error?: string;
  disabled?: boolean;
  clearError?: () => void;
  setShowModal?: any;
  inputStyle?: any;
  onSelect?: any;
  placeholder?: string;
  hiddleForwardIcon?: boolean;
  logo?: any;
  image_type?: any;
  selectContainerStyle?: any;
  child?: any;
  Icon?: any;
}

export interface send_money_top_label_type {
  indicator?: string;
  title?: string;
  account?: any;
  containerContent?: any;
  containerWrapperImageWrapper?: any;
}
