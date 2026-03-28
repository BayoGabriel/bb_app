interface sendMoneyCalculateTransferFeeType {
  amount?: any;
  transfer_to_other_bank_max?: any;
  transfer_to_other_bank_fees_max?: any;
  transfer_to_other_bank_fees?: any;
  free_transfers?: any;
  transactionType?: any;
  bold_transfer_fees?: any;
  use_bold_transfer_fees?: any;
  code?: any;
}

export const send_money_calculate_transfer_fee = ({
  amount,
  transfer_to_other_bank_max,
  transfer_to_other_bank_fees_max,
  transfer_to_other_bank_fees,
}: sendMoneyCalculateTransferFeeType) => {
  return Number(amount) >= transfer_to_other_bank_max
    ? transfer_to_other_bank_fees_max
    : transfer_to_other_bank_fees;
};

export const transfer_fees = ({
  free_transfers,
  transactionType,
  bold_transfer_fees,
  use_bold_transfer_fees,
  code,
  amount,
  transfer_to_other_bank_max,
  transfer_to_other_bank_fees_max,
  transfer_to_other_bank_fees,
}: sendMoneyCalculateTransferFeeType) => {
  return free_transfers === 0
    ? transactionType === 'bold to bold'
      ? code === 'NGN'
        ? bold_transfer_fees
        : use_bold_transfer_fees
      : Number(
          send_money_calculate_transfer_fee({
            amount,
            transfer_to_other_bank_max,
            transfer_to_other_bank_fees_max,
            transfer_to_other_bank_fees,
          })
        )
    : transactionType === 'bold to bold'
    ? code === 'NGN'
      ? '0'
      : '0'
    : '0';
};
