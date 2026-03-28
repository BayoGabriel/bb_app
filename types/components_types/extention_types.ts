import { modalRefSheet } from '../general_types/general_type';

export interface transaction_error_modal_type {
  setErrorState: (x: any) => void;
  errorModalRef: modalRefSheet;
  title: any;
  errorState: any;
  message?: string;
  handlePress?: () => void;
  buttonTitle?: string;
  clearTitle?: string;
}

export interface transaction_error_modal_type {
  setErrorState: (x: any) => void;
  errorModalRef: modalRefSheet;
  title: any;
  errorState: any;
  message?: string;
  handlePress?: () => void;
  buttonTitle?: string;
  clearTitle?: string;
}
