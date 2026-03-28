import { validate_amount_params } from '@/types/general_types/general_type';
import { useDebouncedCallback } from 'use-debounce';

export const use_debounced_bill_amount_validation = ({
  params,
  balance,
  setStatus,
  set_transaction_indicator,
  setLoaderState,
  companyID,
  set_verify,
}: validate_amount_params) => {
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
      if (amount >= Number(params?.maximum_amount || 200000)) {
        setStatus({
          description: `Inputted amount must be less than ${params?.maximum_amount}`,
          error: true,
          title: 'Error Processing Request',
        });

        set_transaction_indicator(false);
        setLoaderState(true);

        return;
      }

      // Validate minimum amount
      if (amount <= Number(params?.minimium_amount || 5)) {
        setStatus({
          description: `Inputted amount must be greater than ${params?.minimium_amount}`,
          error: true,
          title: 'Error Processing Request',
        });

        set_transaction_indicator(false);
        setLoaderState(true);

        return;
      }

      // Validate if the amount exceeds user balance
      if (amount > balance) {
        setStatus({
          description: `Insufficient balance to make this transaction`,
          error: true,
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
