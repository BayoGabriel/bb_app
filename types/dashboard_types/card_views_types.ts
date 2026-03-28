export interface fund_card_amount_keypad_props {
  amount: any;
  params: any;
  validateAmount: any;
  set_amount: (x: any) => void;
  setLoaderModalIndicator: (x: boolean) => void;
  balance: number | string;
}

export interface fund_card_amount_description_balance_type {
  inputValue: any;
  params: any;
  balance: number | string;
}
