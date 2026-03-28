import { ReactNode } from 'react';
import { Control } from 'react-hook-form';
import { ImageSourcePropType, ViewStyle } from 'react-native';
import { modalRefSheet } from '../general_types/general_type';

export interface identity_type {
  text: string;
  sub_text?: string;
  containerStyle?: any;
  profileImageStyle?: any;
  detailsStyles?: any;
  headerTextStyle?: any;
  subContentStyle?: any;
  numberStyle?: any;
  imageUrl?: any;
  loading?: boolean;
  setLoading?: (x: boolean) => void;
  imageStyleWrapper?: any;
  on_verification: () => void;
  tier: any;
  tier_value: any;
}

export interface profile_image_props {
  imageUrl?: ImageSourcePropType;
  loading?: boolean;
  imageStyleWrapper?: any;
  profileImageStyle?: any;
}

export interface profile_details_props {
  text: string;
  sub_text?: string;
  detailsStyles?: any;
  headerTextStyle?: any;
  subContentStyle?: any;
  numberStyle?: any;
}

export interface user_profile_section_props {
  onVerifyPress: () => void;
  settingsMenuData: any[];
  onSettingsItemPress: (route: string) => void;
}

export type business_upgrade_props = {
  verificationStatus: string;
};

export interface profile_description_text_component_type {
  children: ReactNode;
  title?: string;
  navTitle?: string;
  content?: string;
  onPress?: () => void;
  buttonTitle?: string;
  disable?: boolean;
  mainContainer?: any;
  hasButton?: boolean;
  rightImage?: any;
  rightImageStyle?: any;
  MainContainerStyle?: any;
  App_Bar_Style?: any;
  app_bar_main_Styles?: any;
  buttonWrapperStyle?: any;
  Major_Main_Container_Style?: any;
}

export interface owner_and_business_verification_props {
  verifyState?: any;
  businessVerifyState?: any;
  userData?: any;
}

export interface send_email_otp_email_type {
  email: string;
}

export interface profile_email_verificaton_otp_type {
  otp: string;
  otpRef?: string;
  email?: string;
}

export interface send_email_otp_type {
  phoneNumber: string;
  type: string;
  email?: string;
  phone?: string;
}

export interface verify_otp_params {
  email?: string;
  otpRef?: string;
}

export interface bvn_verification_form_props {
  control: any;
}

export interface profile_bvn_verification_type {
  bvn: string;
  firstName: string;
  lastName: string;
}

export interface profile_address_verification_type {
  street: string;
  city: string;
  postalCode: string;
  state: string;
  country: string;
}

export interface profile_address_verification_extention_type {
  address: {
    street: string;
    city: string;
    postalCode: string;
    state: string;
    country: string;
  };
}

export interface selfie_capture_props {
  title?: string;
  onClose: () => void;
  handleTakePics: () => void;
  faceDetector: string;
  faceData: any;
}

export interface selfie_camera_view_props {
  facing: 'front' | 'back';
  faceDetector: string;
  faceData: any;
  setFaceDetector: (value: string) => void;
  handleTakePics: () => void;
  cameraRef?: React.Ref<any>;
  style?: ViewStyle;
}

export interface selfie_ponfirmation_props {
  navTitle?: string;
  disable: boolean;
  onCancel: () => void;
  onContinue: () => void;
  cancelTitle?: string;
  height: number;
  imageUri: string;
}

interface Instruction {
  text: string;
}

export interface selfie_instructions_props {
  instructions: Instruction[];
}

export interface selfie_image_display_props {
  imageSource?: ImageSourcePropType;
  Image_Function?: any;
  image_function?: boolean;
}

export interface profile_selfie_section_props {
  title: string;
  instructions: any;
  imageSource?: any;
  Image_Function?: any;
  image_function?: boolean;
}

export interface profile_selfie_container_props {
  title?: string;
  buttonTitle?: string;
  isLoading: boolean;
  onPress: () => void;
}

export interface profile_document_verification_type {
  NIN?: string;
  IDNumber: string;
  typeOfID?: string;
}

export interface government_id_selector_props {
  selectedId?: { title?: string };
  control: any;
  onOpenModal: () => void;
}

export interface profile_document_verification_props {
  selectedId?: { Ab: string; image: any; title: string };
  control: any;
  onOpenModal: () => void;
}

export interface document_props_params {
  DocumentNumber?: boolean;
  DocumentImage?: boolean;
}

export interface profile_document_verification_extention_type {
  NIN?: string;
  IDNumber?: string;
  typeOfID?: string;
  DocumentNumber?: boolean;
  DocumentImage?: boolean;
}

export interface id_verification_preview_props {
  imageUri: string;
  NIN?: string;
  typeOfID?: string;
  IDNumber?: string;
}

export interface profile_document_verification_extra_props {
  imagePicked?: string;
  onUploadPress: () => void;
}

export interface id_image_upload_props {
  imagePicked?: string;
  onUploadPress: () => void;
}

export interface profile_business_company_verification_model_type {
  companyName: string;
  companyRegNo: string;
  companyEmail: string;
  companyPhoneNumber: string;
}

export interface business_details_form_advanced_props {
  companyRegDate: string;
  companyName: string;
  companyRegNo: string;
  companyRegType: string;
  companyPhoneNumber: string;
  companyEmail: string;
  companyCategory: string;
}

export interface business_profile_form_props {
  control: Control<any>;
  businessTypeModalRef: modalRefSheet;
  ownShareModalRef: modalRefSheet;
  businessCategoryModalRef: modalRefSheet;
  businessRegDateModalRef: modalRefSheet;
  updateBusinessType?: string;
  updateBusinessOwnership?: string;
  updateBusinessCategory?: string;
  updateBusinessRegDate?: string;
}

export interface business_details_form_props {
  updateBusinessType: string;
  updateBusinessOwnership?: string;
  updateBusinessCategory?: string;
  control: Control<any>;
  updateBusinessRegDate?: string;
  ownShareModalRef: modalRefSheet;
  businessCategoryModalRef: modalRefSheet;
  businessRegDateModalRef: modalRefSheet;
}

export interface profile_business_company_address_verification_model_type {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface profile_major_business_company_address_verification_model_type {
  companyAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
}

export interface profile_business_company_address_verification_advanced_model_type {
  companyAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
  companyRegDate?: string;
  companyName?: string;
  companyRegNo?: string;
  companyRegType?: string;
  companyPhoneNumber?: string;
  companyEmail: string;
  companyCategory?: string;
}

export interface profile_step_screen_props {
  isDetailsOpen: boolean;
  disableButton?: boolean;
  onContinueToDetails: () => void;
  onContinue: () => void;
  onCancel: () => void;
  control: any;
  sections: any;
}

export interface profile_info_section_props {
  sections: {
    title: string;
    headers: string[];
    values: (string | undefined)[];
    onEdit?: () => void;
  }[];
}

export interface business_info_card_props {
  title: string;
  headers: string[];
  values: (string | undefined)[];
  onEdit?: () => void;
}

export interface profile_step_screen_props {
  isDetailsOpen: boolean;
  disableButton?: boolean;
  onContinueToDetails: () => void;
  onContinue: () => void;
  onCancel: () => void;
  control: any;
  sections: any;
}

export interface claim_cashback_props {
  companyID: string;
}

export type business_proof_uploader_props = {
  label?: string;
  placeholder?: string;
  selectedId?: { title: string };
  onDocumentPress: () => void;
  imagePicked: any;
  onUploadPress: () => void;
};

export interface profile_business_document_uploadID_verification_preview_props {
  typeOfID?: string;
  imageUri: string;
}

export interface profile_document_data_upload_component_props {
  typeOfID?: string;
  imagePicked: string;
  photoModalRef: modalRefSheet;
  handleUploadId: () => void;
  setOpenModal: (x: boolean) => void;
  openModal: boolean;
  navTitle: string;
  title: string;
  content: string;
  top_component?: any;
  lower_component?: any;
}

export interface search_input_props {
  handle_search_users: (x: any) => void;
  search_query: string;
}

export type business_profile_card_props = {
  companyName: string;
  companyCategory: string;
  on_change_pic: () => void;
  logo?: boolean;
  src?: any;
};

export type business_details_card_props = {
  category?: string;
  address?: any;
  description?: string;
  onEditPress?: () => void;
};

export type business_account_info_item = {
  label: string;
  value?: string;
};

export type business_account_info_list_props = {
  items: business_account_info_item[];
};

export type business_account_highlighte_value_card_props = {
  label: string;
  value?: string;
  actionText?: string;
  onActionPress?: () => void;
};

export type tier_details = {
  tier: number;
  maximumBalance: number;
  maximumBalanceDisplay: string;
  maximumDeposit: number;
  maximumTransfer: number;
  maximumDailyLimit: number;
};

export type account_info = {
  accountNumber: string;
  spentToday: number;
  unSpentToday: number;
};

export type account_limit_display_type = {
  tier: number;
  currentTierDetails: tier_details | null;
  userTier: number;
  accountInfo: account_info | null;
};

export type account_tiers = 0 | 1 | 2;

export type TierDetails = {
  tier: number;
  maximumBalance: number;
  maximumBalanceDisplay: string;
  maximumDeposit: number;
  maximumTransfer: number;
  maximumDailyLimit: number;
};

export type AccountInfo = {
  accountNumber: string;
  spentToday: number;
  unSpentToday: number;
};

export type account_limit_main_types = {
  tiers: account_tiers[];
  tier: number;
  setTier: React.Dispatch<React.SetStateAction<account_tiers>>;
  currentTierDetails: TierDetails | null;
  userTier: number;
  accountInfo: AccountInfo | null;
  isLoading: boolean;
};
