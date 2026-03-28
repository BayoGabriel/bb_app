import BottomSheet from '@gorhom/bottom-sheet';
import { Control } from 'react-hook-form';
import {
  ImageSourcePropType,
  ImageStyle,
  TextStyle,
  ViewStyle,
} from 'react-native';

export interface profile_badge_button_props {
  onPress?: () => void;
  prifile_with_image?: boolean;
  ProfileIcon: any;
  profileImage?: ImageSourcePropType;
  memberShipLevel?: number;
  titleAdditional?: string;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  textStyle?: TextStyle;
}
export interface major_t_wrapper_type {
  modalVisible: boolean;
  setModalVisible: (x: boolean) => void;
  children: any;
  containerStyle?: any;
}
export interface progress_loader_type {
  visible: boolean;
}
export interface notification_modal_type {
  message?: string;
  title?: string;
  adjustHieght?: string;
  image?: any;
  buttonTitle?: string;
  onPress?: () => void;
  loading?: boolean;
  setCode?: any;
  clearCode?: boolean;
  onDismiss?: () => void;
}

export interface notify_card_type {
  image: any;
  title: string;
  subTitle: string;
  date: any;
  onPress?: () => void;
  viewState?: string;
  read?: boolean;
}
export interface top_bar_inteface {
  leadingIcon?: boolean;
  leadingOnPress?: () => void;
  title?: string | undefined;
  titleAdditional?: string | undefined;
  trailingIcon?: boolean;
  trailingOnPress?: () => void;
  style?: any;
  hideTrailing?: boolean;
  IconTrail?: any;
  prifile_with_image?: boolean;
  ProfileIcon?: any;
  profileImage?: any;
  onPressable?: () => void;
  Badge?: boolean;
  counter?: string;
  custom?: boolean;
  customView?: any;
  titleStyle?: any;
  memberShipLevel?: any;
  functions_id?: boolean;
  num?: number;
  remove_go_back?: boolean;
  back_arrow?: any;
  right_component?: boolean;
  closing?: boolean;
  onPress?: () => void;
}

export interface app_input_interface {
  label?: string;
  control_name: string;
  placeholder?: string;
  secureTextField?: boolean;
  error?: string;
  selectedToken?: string;
  disabled?: boolean;
  control?: Control<any>;
  clearError?: () => void;
  setShowModal?: () => void;
  leadingIcon?: any;
  leadingText?: string;
  marginTop?: number;
  marginBottom?: number;
  checkForSignUp?: boolean;
  function_id?: boolean;
  icon?: any;
}

export interface resend_code_props {
  seconds: number;
  isRunning?: any;
  loadResend?: boolean;
  voiceCall?: number;
  onResend: () => void;
  onOpenOptions?: () => void;
}

export interface owner_verification_props {
  verifyState?: any;
  excludeKeys?: string[];
  verificationMap: Record<string, { title: string; image: any }>;
  title: string;
}

export interface tier_verification_type {
  componentFooter?: boolean; // Indicates whether to display the component footer
  verificationTitle?: string; // Title for the verification section
  upgradeTitle?: string; // Title for the upgrade section
  onpress?: () => void; // Function to be called on TouchableOpacity press
  progress_counter?: number;
  hasVerifyButton?: boolean;
}

export interface phone_number_input_with_contacts_props {
  value: string;
  label?: string;
  placeholder?: string;
  showLabel?: boolean;
  maxLength?: number;
  disabled?: boolean;
  isLeading?: boolean;
  isTrailing?: boolean;
  checker?: boolean;

  // Input events
  onChange: (val: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;

  // Leading selector props
  selectItemPlaceholder?: string;
  image?: string;
  onSelectPress?: () => void;

  // Trailing button props
  showActionButton?: boolean;
  actionButtonLabel?: string;
  onActionPress?: () => void;
}

export interface contact_list_view_type {
  contactModalRef: React.RefObject<BottomSheet>;
  contactList?: any;
  collectUserDetails: (x: any) => void;
  isLoading?: boolean;
}

export interface contact_array_list_type {
  contactList?: any;
  collectUserDetails: (x: any) => void;
  isLoading?: boolean;
}

export interface custom_keyboard_input_type {
  inputValue: string;
  currency: string;
  balanceChecker: string;
  balance: number | string;
  balanceContainer?: any;
  currencyTitle?: string;
}

export interface contact_type {
  onPress: () => void;
}

export interface major_animation_type {
  modalVisible: boolean;
  setModalVisible: (x: boolean) => void;
  children: any;
  containerStyle?: any;
}
export interface profile_multiple_dropdown_type {
  description: string;
  title: string;
  onPress: () => void;
}

export interface app_tab_type {
  tab_array: { title: string; content: string }[];

  selection: string;

  setSelection: (x: string) => void;
}
