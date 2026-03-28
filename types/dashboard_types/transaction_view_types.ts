export interface transaction_details_type {
  case_type?: string;
  data?: Record<string, any>;
  transaction?: any;
  on_refund: () => void;
  openRefundModal: () => void;
  send_receipt?: boolean;
}

export interface more_action_buttons_props {
  on_refund: () => void;

  openRefundModal: () => void;
}

export interface transaction_refund_props {
  TRANS_ID?: string;
  paymentReference?: string;
  companyID: string;
}

export interface receipt_container_type {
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

export interface model_text_details_type {
  label?: string;
  title?: string;
  subTitle?: string;
  description?: string;
}
