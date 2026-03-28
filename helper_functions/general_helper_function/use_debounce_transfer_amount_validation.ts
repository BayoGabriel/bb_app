import { validate_transfer_amount_params } from '@/types/general_types/general_type';
import { useDebouncedCallback } from 'use-debounce';
import { send_money_calculate_transfer_fee } from './send_money_calculate_transfer_fee';

export const use_debounced_transfer_amount_validation = ({
  operation_data,
  isBold,
  balance,
  setStatus,
  set_transaction_indicator,
  transfer_to_other_bank_max,
  transfer_to_other_bank_fees_max,
  transfer_to_other_bank_fees,
  setLoaderState,
  companyID,
  set_verify,
}: validate_transfer_amount_params) => {
  const minimum_amount = operation_data?.transfer?.NGN?.minimum;

  const validateAmount = useDebouncedCallback(
    async (value) => {
      if (!companyID) {
        set_verify(true);
        set_transaction_indicator(false);

        setLoaderState(false);

        return;
      }

      const amount = Number(value);

      // Ensure the amount with fees does not exceed available balance
      const totalWithFees = send_money_calculate_transfer_fee({
        amount: balance,
        transfer_to_other_bank_max,
        transfer_to_other_bank_fees_max,
        transfer_to_other_bank_fees,
      });

      // Reset error state
      setStatus({
        title: '',
        error: false,
        description: '',
      });

      // Validation for "BoldSwitch to BoldSwitch" transactions
      if (isBold) {
        if (amount < Number(minimum_amount)) {
          setStatus({
            description: `inputted Amount must be Greater than ${minimum_amount}`,
            error: false,
            title: 'Error Processing Request',
          });
          set_transaction_indicator(false);
          setLoaderState(true);
          return;
        }

        if (amount > balance) {
          setStatus({
            description: `insufficient balance to make this transaction`,
            error: false,
            title: 'Error Processing Request',
          });
          set_transaction_indicator(false);
          setLoaderState(true);
          return;
        }
      } else {
        // Validation for other bank transactions
        if (amount < Number(minimum_amount)) {
          setStatus({
            status: `inputted Amount must be Greater than ${minimum_amount}`,
            error: false,
            title: 'Error Processing Request',
          });
          set_transaction_indicator(false);
          setLoaderState(true);
          return;
        }

        if (amount > balance) {
          setStatus({
            status: `insufficient balance to make this transaction`,
            error: false,
            title: 'Error Processing Request',
          });
          set_transaction_indicator(false);
          setLoaderState(true);
          return;
        }

        if (totalWithFees > Number(balance)) {
          setStatus({
            status: `inputted Amount With Fees ${totalWithFees} must be Less than ${balance}`,
            error: false,
            title: 'Error Processing Request',
          });
          set_transaction_indicator(false);
          setLoaderState(true);
          return;
        }
      }

      // Reset loader indicator
      set_transaction_indicator(false);
      setLoaderState(false);
    },
    1000 // Delay
  );

  return { validateAmount };
};
