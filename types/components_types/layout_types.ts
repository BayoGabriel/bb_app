import { ReactNode } from 'react';

export interface modal_auth_wrapper_props {
  children: React.ReactNode;
  loaderRef: React.RefObject<any>;
  errorModalRef: React.RefObject<any>;
  status: { title?: string; error?: boolean; description?: string };
  setStatus: (status: any) => void;
  loaderText?: string;
  handlePress?: () => void;
  buttonTitle?: string;
  clearTitle?: string;
  handleLoaderChange?: (x: any) => void;
}

export interface overview_todo_type {
  toDoMenu?: any;
  title?: string;
  toDoMenuContainerStyle?: any;
  todoContainer?: any;
  toDoMainContainer?: any;
  topIcon?: any;
}

export interface managable_card_type {
  container?: object;
  contentStyle?: object;
  imageAlign?: object;
  image?: any;
  children: ReactNode;
}
