export interface bills_amount_review_screen_modal_props {
  params: any;
  inputValue: any;
  balance: any;
  reviewScreenModal: React.RefObject<any>;
  handlePayout: () => void;
  reward: any;
  inputedNumber?: any;
  isBold?: boolean;
  bankName?: string;
  imageExtension?: any;
  logoImage?: string;
}

export interface bills_amount_data_review_screen_modal_props {
  params: any;
  inputValue: any;
  balance: any;
  reviewScreenModal: React.RefObject<any>;
  handlePayout: () => void;
  reward: any;
  billsType?: any;
  // justAmount,
  userData?: any;
  getCashbackAmount?: any;
  discount?: boolean;
  setDiscount?: (x: boolean) => void;
  approveDiscount?: any;
  refetch?: any;
  isRefetching?: any;
  dataDiscount?: any;
  setApproveDiscount?: any;
  dataDiscountRemaining?: number;
  phone_number?: any;
}
export interface fund_card_review_screen_modal_props {
  params: any;
  inputValue: any;
  balance: any;
  reviewScreenModal: React.RefObject<any>;
  handlePayout: () => void;
  reward: any;
}
