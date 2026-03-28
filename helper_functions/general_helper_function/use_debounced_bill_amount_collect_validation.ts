import { validate_amount_operation_props } from '@/types/general_types/general_type';
import { useDebouncedCallback } from 'use-debounce';

export const use_debounced_bill_amount_collect_validation = ({
  operation_data,
  balance,
  setStatus,
  set_transaction_indicator,
  setLoaderState,
  companyID,
  set_verify,
}: validate_amount_operation_props) => {
  const minimum_amount = operation_data?.transfer?.NGN?.minimum;

  const validateAmount = useDebouncedCallback(
    async (value: any) => {
      const amount = Number(value);

      setStatus({
        title: '',
        error: false,
        description: '',
      });

      if (!companyID) {
        set_verify(true);
        set_transaction_indicator(false);

        setLoaderState(false);

        return;
      }

      // Validate maximum amount
      if (amount < Number(minimum_amount)) {
        setStatus({
          description: `inputted Amount must be Greater than ${minimum_amount}`,
          error: true,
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

      // Reset error state before validation
      setStatus({
        title: '',
        error: false,
        description: '',
      });

      set_transaction_indicator(false);
      setLoaderState(false);
    },
    1000 // Debounce delay
  );

  return { validateAmount };
};
