import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { AxiosError } from 'axios';
import { ReactNode } from 'react';
import { DimensionValue, StyleProp, ViewStyle } from 'react-native';
import { SharedValue } from 'react-native-reanimated';

export interface children_Props {
  children: ReactNode;
}

export interface NavigationConfig {
  name: string;
  options?: object;
}

export interface NavigationProps {
  screens: NavigationConfig[];
}

export interface on_boarding_data_type {
  id: number;
  animation: any;
  text: string;
  textSub: string;
  description: string;
  textColor: string;
  backgroundColor: string;
}

export type Dot_Pagination_Props = {
  index: number;
  x: SharedValue<number>;
};

export interface App_Gap_Content_SeperatorType {
  containerOne: ReactNode;
  containerTwo: ReactNode;
  gap: number;
  containerStyle?: {};
}

export interface gap_content_row_props {
  title?: string;
  content: string;
  gap?: number;
  titleStyle?: any;
  contentStyle?: any;
  containerStyle?: any;
}

export interface auth_wrapper_props {
  onboardTitle?: string;
  donutIcon?: any;
  pageLabelTitle?: string;
  pageLabelDescription?: string;
  topChild?: any;
  bottomChild?: any;
  buttonPress?: () => void;
  buttonPressLeft?: () => void;
  OneButton?: boolean;
  buttonDiable?: boolean;
  buttonLeftDiable?: boolean;
  buttonLeftText?: string;
  hideTrailing?: boolean;
  remove_go_back?: boolean;
  buttonText?: string;
  want_button?: boolean;
  isLoading?: boolean;
  functions_id?: boolean;
  num?: number;
}

export interface skeleton_props {
  variant?: 'box' | 'circle';
  width: any;
  height: number;
  background?: StyleProp<ViewStyle>;
  marginVertical?: StyleProp<ViewStyle>;
  newStyles?: StyleProp<ViewStyle>;
}

export type icon_button_props = {
  icon?: any;

  onPress?: any;

  label?: any;

  Badge?: boolean;

  counter?: string;

  style?: any;

  width?: any;

  height?: any;

  radius?: any;
  size?: any;
  backgroundColor?: string;
  marginTop?: number;

  labelStyle?: any;

  textImage?: boolean;

  iconImage?: any;
  innerContainerStyle?: any;
  function?: boolean;
};

export interface template_props {
  children: React.ReactNode;
  style?: any;
  hideGoBack?: boolean;
  title?: string;
  type?: boolean;
  IconTrail?: any;
  authForTitle?: boolean;
  hideTrailing?: boolean;
  remove_go_back?: boolean;
  authTitle?: string;
  licenced?: boolean;
  functions_id?: boolean;
  num?: number;
}

export type app_button_props = {
  fontSize?: number;
  titleColor?: string;
  marginTop?: number;
  backgroundColor?: string;
  width?: DimensionValue;
  height?: number;
  testID?: string;
  marginHorizontal?: number;
  onPress?: () => void;
  disable?: boolean;
  title?: string;
  borderRadius?: number;
  loading?: boolean;
  borderColor?: string;
  borderWidth?: number;
  style?: ViewStyle | any;
  indicator?: boolean;
};

export interface ErrorContentType {
  error: boolean;
  title: string;
  description: string;
}

export type modalRef = React.RefObject<BottomSheetModal>;

export type modalRefSheet = React.RefObject<BottomSheet>;

export type ErrorStateType = (status: ErrorContentType) => void;

export interface ErrorResponse {
  message: string;
  title?: string;
}

export interface CustomAxiosError extends AxiosError<ErrorResponse> {
  title?: string; // Adding the custom property
}

export type String_state_function_type = (status: string) => void;

export type storage_data = {
  deviceID?: string;
  token?: string;
  isLoggedIn?: boolean;
  accountNumber?: string;
  payToken?: string;
  biometric?: boolean;
  indicator?: string;
  firstName?: string;
  lastName?: string;
};

export type children_node = { children: React.ReactNode };

export interface reciept_header_type {
  details: any;
}

export interface transfer_transaction_receipt_type {
  data: any[];
}

export type loader_message_state_type = (message: string) => void;

export interface profile_selfie_comfirm_type_type {
  onCancel: () => void;
  onContinue: () => void;
  navTitle: string;
  cancelTitle?: string;
  extraComponent?: any;
  height?: any;
  disable?: boolean;
  comfirmButton?: any;
  cancelButton?: any;
  mainContainerStyle?: any;
  title?: string;
  content?: string;
  mainContainer?: any;
  mainContainerComfirm?: any;
}

export interface image_upload_container_type {
  containerWrapper: any;
  title: string;
  onPress: () => void;
  image: any;
  hasSubText?: boolean;
  subText?: string;
  uploadIconAndTextContainer?: any;
}

export interface profile_selfie_comfirm_type_type {
  onCancel: () => void;
  onContinue: () => void;
  navTitle: string;
  cancelTitle?: string;
  extraComponent?: any;
  height?: any;
  disable?: boolean;
  comfirmButton?: any;
  cancelButton?: any;
  mainContainerStyle?: any;
  title?: string;
  content?: string;
  mainContainer?: any;
  mainContainerComfirm?: any;
}

export interface confirm_ios_date_props {
  date: Date | null;
  showDateIndicator: string;
  setGetDateOne: (formattedDate: string) => void;
  setSendDateOne: (formattedDate: string) => void;
  setOpen: (isOpen: boolean) => void;
  setShowDateIndicator: (indicator: string) => void;
}

export interface handle_date_change_props {
  type: 'set' | 'dismissed';
  selectedDate: Date;
  setDate: (date: Date) => void;
  setGetDateOne: (formattedDate: string) => void;
  setSendDateOne: (formattedDate: string) => void;
  setOpen: (isOpen: boolean) => void;
  setShowDateIndicator: (indicator: string) => void;
}

export interface custom_date_rage_modal_type {
  title: string;
  ClearTimer: () => void;
  onDismiss?: () => void;
  businessRegDateModalRef: modalRefSheet;
  OnPress?:
    | ((w: string | undefined, y: string | undefined) => void)
    | undefined;
}

export interface contact_props {
  details: any;
  collect_user_details: (
    details: any,
    contactModalRef: React.RefObject<any>,
    errorModalRef: React.RefObject<any>,
    setErrorState: (errorState: any) => void,
    setNumber: (number: string) => void,
  ) => any;
  contactModalRef: React.RefObject<any>;
  errorModalRef: React.RefObject<any>;
  setStatus: (errorState: any) => void;
  set_phone_number: (number: string) => void;
  SelectNetwork: (value: any, services: any) => void;
  services: any;
}

export interface contact_account_props {
  details: any;
  collect_user_details: (
    details: any,
    contactModalRef: React.RefObject<any>,
    errorModalRef: React.RefObject<any>,
    setErrorState: (errorState: any) => void,
    setNumber: (number: string) => void,
  ) => any;
  contactModalRef: React.RefObject<any>;
  errorModalRef: React.RefObject<any>;
  setStatus: (errorState: any) => void;
  select_account: (number: string) => void;
}

export interface validate_amount_params {
  params: any;
  balance: any;
  setStatus: (state: any) => void;
  set_transaction_indicator: (x: boolean) => void;
  setLoaderState: (x: boolean) => void;
  companyID: any;
  set_verify: (x: boolean) => void;
}

export interface validate_amount_operation_props {
  operation_data: any;
  balance: any;
  setStatus: (state: any) => void;
  set_transaction_indicator: (x: boolean) => void;
  setLoaderState: (x: boolean) => void;
  companyID: any;
  set_verify: (x: boolean) => void;
}

export interface validate_transfer_amount_params {
  operation_data: any;
  isBold: boolean;
  balance: any;
  setStatus: (state: any) => void;
  set_transaction_indicator: (x: boolean) => void;
  transfer_to_other_bank_max?: any;
  transfer_to_other_bank_fees_max?: any;
  transfer_to_other_bank_fees?: any;
  setLoaderState: (x: boolean) => void;
  companyID: any;
  set_verify: (x: boolean) => void;
}
