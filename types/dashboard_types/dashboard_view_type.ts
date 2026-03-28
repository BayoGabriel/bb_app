export interface overview_account_details_props {
  setModalCurrency?: () => void;
  handlePress?: any;
  account?: any;
}

export interface overview_card_types {
  setModalCurrency?: () => void;
  onPress?: () => void;
  savingsCal?: any;
  openQrCodeScanner?: () => void;
  loading?: boolean;
  selectCurrency?: any;
  modalRef?: any;
  localRef?: any;
  calData?: any;
  lockPeriodApi?: any;
  isRefetching?: any;
  isLoading?: any;
  calIsRefetching?: any;
  selectedCurrency?: any;
}
