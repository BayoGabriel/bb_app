import { ReactNode } from 'react';

export type user_auth_details = {
  phoneNumber?: string;
  isBiometric?: boolean;
  pin: string | null;
  deviceID?: string;
};

export type user_bill_beneficiary_details = {
  category: string;
  billerNumber: string;
  serviceID: string;
};

export type user_beneficiary_list_type = {
  type: string;
  serviceCategrory: string;
};

export type user_bill_beneficiary_add = {
  category: string;
  tag: string;
  serviceCategrory: string;
  serviceID: string;
  serviceName: string;
  customerName: string;
  billerNumber: any;
  variationCode: any;
  billType: string;
};

export type user_bill_beneficiary_remove = {
  _id: string;
};

export interface TemplateWrapperType {
  children: any;
}

export interface content_scroll_wrapper_props {
  children?: ReactNode;
  LowerContent?: ReactNode;
  contentStyleWrapper?: any;
  UpperContent?: boolean;
}

export interface header_bar_props {
  navTitle?: string;
  onPress?: () => void;
  style?: any;
  titleStyle?: any;
  AppBarStyle?: any;
  image?: any;
  rightIImage?: any;
  rightImageStyle?: any;
  back_arrow?: any;
  remove_go_back?: boolean;
  right_component?: boolean;
  app_bar_main_Styles?: any;
  closing?: boolean;
  customView?: any;
  custom?: boolean;
}

export interface body_container_props {
  children?: ReactNode;
  LowerContent?: ReactNode;
  MainContainer?: any;
  navTitle?: string;
  contentStyleWrapper?: any;
  onPress?: () => void;
  modal?: boolean;
  style?: any;
  AppNavStyle?: any;
  titleStyle?: any;
  AppBarStyle?: any;
  UpperContent?: boolean;
  image?: any;
  rightIImage?: any;
  rightImageStyle?: any;
  remove_go_back?: boolean;
  right_component?: boolean;
  app_bar_main_Styles?: any;
  scroll?: boolean;
  closing?: boolean;
  customView?: any;
  custom?: boolean;
}

export interface clear_notification_props {
  _id: string;
  type: string;
  companyID: string;
  payload?: any;
}

export interface notification_props {
  page: number;
  limit: number;
  type: string;
  companyID: string;
}
