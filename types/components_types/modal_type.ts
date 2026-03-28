import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

export interface loader_components_interface {
  text: string;
  onDismiss?: () => void;
  handleLoaderChange?: (x: any) => void;
}
export interface user_success_modal_main_type {
  onPress?: () => void;
  amount?: number;
}
export interface notification_modal_interface {
  message?: string;
  title?: string;
  adjustHieght?: string;
  Image: any;
  buttonTitle?: string;
  clearTitle?: string;
  onPress?: () => void;
  loading?: boolean;
  setCode?: any;
  clearCode?: boolean;
  onDismiss?: () => void;
  onPressCancel?: () => void;
}

export interface vioce_call_modal_type {
  handlePress: () => void;
  handlePressWhatsApp: () => void;
}

export interface account_modal_interface {
  ComponentStyle: string;
  onDismiss?: () => void;
  onPress: () => void;
  style?: any;
  menuLeftContainer?: any;
  leadingStyle?: any;
  dataMenu?: any;
  bottomButton?: boolean;
  trailingIcon?: boolean;
  title: string;
}

export interface successful_screen_type {
  title: string;
  text: string;
  subButtonText?: string;
  buttonText: string;
  subButtonPress?: () => void;
  buttonPress: () => void;
  buttonStyle?: any;
  subButtonStyle?: any;
  titleStyle?: object;
  textStyle?: object;
  showSubButton?: boolean;
  titleColorButton?: string;
  tittleColorSubButton?: string;
  successful?: boolean;
}

export interface app_successful_full_modal_type extends successful_screen_type {
  isSuccessful?: boolean;
}

export interface custom_bills_selction_modal_interface {
  title: string;
  data?: any;
  ComponentStyle?: any;
  HandleItems: (x: any) => void;
  image?: boolean;
  billsType?: string;
  onPress?: () => void;
}

export interface review_interface {
  ComponentStyle?: any;
  onDismiss?: () => void;
  onPress?: () => void;
  style?: any;
  menuLeftContainer?: any;
  leadingStyle?: any;
  trailingIcon?: any;
  trailingStyle?: any;
  dataMenu?: any;
  title: string;
  data?: any;
  HandleItems: (x: any) => void;
  image?: boolean;
  function_icon?: boolean;
}

export interface app_select_business_type_type {
  title: string;
  handlePress: (x: any) => void;
  data: {}[];
  placeHolder?: string;
  hasSearch?: boolean;
  size?: any;
}

export interface custom_bills_selction_modal_interface {
  title: string;
  data?: any;
  ComponentStyle?: any;
  HandleItems: (x: any) => void;
  image?: boolean;
  billsType?: string;
  onPress?: () => void;
}

export interface slide_from_down_modal_type {
  children: any;
  containerStyle?: any;
  onDismiss?: () => void;
  size: any;
  indicator_slide: string;
  backgroundStyle?: any;
  modalStyle?: any;
  enableOverDrag?: boolean;
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
}

export interface contact_modal_props {
  contactModalRef: React.RefObject<BottomSheetModal>;
  contacts: any[];
  collectUserDetails: (x: any) => void;
  onDismiss?: () => void;
  isLoading?: boolean;
}

export interface amount_bills_review_modal_build_type {
  billsRef?: React.RefObject<any>;
  setCount?: (count: number) => void;
  reviewState?: any;
  onPress: () => void;
  buttonDisable?: boolean;
  buttonLoading?: boolean;
  fundsChecker?: boolean;
  mediumFundsChecker?: boolean;
  image?: any;
  bills?: boolean;
  amount_value?: boolean;
  amount?: any;
  icon?: any;
  ComponentStyle?: any;
  onDismiss?: () => void;
  currency?: any;
  symbol?: any;
  btnTitle?: string;
  totalAmount?: any;
}

export interface bulks_review_modal_build_type {
  reviewModalRef?: React.RefObject<any>;
  reviewState?: any;
  onPress: () => void;
  buttonDisable?: boolean;
  buttonLoading?: boolean;
  fundsChecker?: boolean;
  mediumFundsChecker?: boolean;
  image?: any;
  bills?: boolean;
  amount_value?: boolean;
  amount?: any;
  icon?: any;
  ComponentStyle?: any;
  onDismiss?: () => void;
  currency?: any;
  symbol?: any;
  btnTitle?: string;
  totalAmount?: any;
}

export interface fund_card_review_modal_build_type {
  billsRef?: React.RefObject<any>;
  setCount?: (count: number) => void;
  reviewState?: any;
  onPress: () => void;
  buttonDisable?: boolean;
  buttonLoading?: boolean;
  fundsChecker?: boolean;
  mediumFundsChecker?: boolean;
  image?: any;
  bills?: boolean;
  amount_value?: boolean;
  amount?: any;
  icon?: any;
  ComponentStyle?: any;
  onDismiss?: () => void;
  currency?: any;
  symbol?: any;
}

export interface amount_bills_data_review_modal_build_type {
  billsRef?: React.RefObject<any>;
  setCount?: (count: number) => void;
  reviewState?: any;
  onPress: () => void;
  buttonDisable?: boolean;
  buttonLoading?: boolean;
  fundsChecker?: boolean;
  mediumFundsChecker?: boolean;
  image?: any;
  bills?: boolean;
  amount_value?: boolean;
  amount?: any;
  icon?: any;
  ComponentStyle?: any;
  onDismiss?: () => void;
  currency?: any;
  symbol?: any;
  dataDiscountPercent?: any;
  discountDetails?: any;
  dataAmount?: boolean;
  isRefetching?: any;
  discount?: boolean;
  setDiscount?: (x: boolean) => void;
  refetch?: any;
  SomeIcon?: any;
  amountDetails?: any;
  subAmountDetails?: any;
  billsType?: any;
  DiscountApply?: any;
}

export interface profile_Logout_modal_builder_type {
  logoutRef: React.RefObject<any>;
  loaderMessage: string;
  handeLocalStorage: () => void;
  onDismiss?: () => void;
}

export interface transact_success_interface {
  amount: string;
  symbol: string;
  onPress: () => void;
  modalheight?: string;
  icon?: any;
  descriptionText: string;
  title?: string;
  rightButton?: string;
  hasTitle?: boolean;
  successModalRef?: React.RefObject<any>;
  onDismiss?: () => void;
  Cancel_Modal_On_Press?: () => void;
}

export interface in_app_lock_screen_props {
  pin?: any;
  setPin: (x: any) => void;
  authenticate: any;
  inAppRef?: React.RefObject<any>;
  onDismiss?: () => void;
  modalheight?: string;
  biometric?: boolean;
}

export type beneficiary_modal_builder_props = {
  benficiaryRef?: React.RefObject<any>;
  showTextImage?: boolean;
  icon: ReactNode;
  accountName: string;
  accountDetails: string;
  toggleEnabled?: boolean;
  onToggleChange?: () => void;
  onDismiss?: () => void;
  onCancel?: () => void;
  onConfirm?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  loader?: boolean;
};

export interface delete_modal_props {
  closeDeleteModal: () => void;
  onPress: () => void;
  description?: string;
  title?: string;
  // firstText?: string;
  // secondText?: string;
}

export interface account_statement_modal_type {
  modalArray: { title: string }[];
  title: string;
  visible: any;
  setVisible: (x: boolean) => void;
  setContent: any;
  modalRef: any;
}
export interface account_stateent_success_modal {
  visible: boolean;
  onClose: () => void;
}
