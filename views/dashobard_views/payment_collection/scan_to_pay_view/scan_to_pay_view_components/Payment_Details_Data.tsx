import { Copy_Icon } from '@/assets';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import Text_With_Icon from '@/components/widget/Text_With_Icon';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { payment_details_card_styles } from '@/styles/dashboard_styles/payment_collection_styles/payment_detail_card_styles';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import moment from 'moment';
import { Pressable } from 'react-native';

export const payment_details = (payment_state: any, description: string) => [
  {
    label: 'Amount Paid',
    value: (
      <Currency_Formatter
        value={payment_state?.amount}
        currency="₦"
        textStlyes={payment_details_card_styles.rightText}
      />
    ),
  },
  { label: 'Note', value: description || '' },
  { label: 'Payment Method', value: 'Boldswitch Transfer' },
];

export const completed_details = (payment_state: any) => [
  {
    label: 'Date/Time',
    value: moment(payment_state?.created_at).format('DD-MM-YYYY hh:mm:ss'),
  },
  {
    label: 'Transaction ID',
    value: (
      <Text_With_Icon
        text={`${payment_state?.paymentReference?.slice(0, 16)}...`}
        containerStyle={account_details_styles.container}
        textStyle={account_details_styles.text}
        Icon={
          <Pressable
            onPress={() => {
              copy_to_clipboard(payment_state?.paymentReference);
              toast_ios_copied('copied');
            }}
            style={{ width: 20, height: 19 }}
          >
            <Copy_Icon />
          </Pressable>
        }
      />
    ),
  },
];
