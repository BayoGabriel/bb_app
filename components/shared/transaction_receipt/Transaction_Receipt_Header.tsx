import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import Text_Badge from '@/components/widget/Text_Badge';
import { COLORS } from '@/constants/Colors';
import { transaction_receipt_header_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_receipt_header_styles';
import { reciept_header_type } from '@/types/general_types/general_type';
import { CARD_AMOUNT_DIVISOR } from '@/utils/card_utils';
import moment from 'moment';
import { View } from 'react-native';

const Reciept_Header = ({ details }: reciept_header_type) => {
  return (
    <View style={transaction_receipt_header_styles.containerOne}>
      <View style={transaction_receipt_header_styles.statusRowContainer}>
        <View style={transaction_receipt_header_styles.statusRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <App_Text
              title={`${details?.entry?.toLowerCase() === 'debit' ? '-' : '+'}`}
              style={[
                transaction_receipt_header_styles.bigTitle,
                details?.entry?.toLowerCase() === 'credit'
                  ? { color: COLORS.emeraldGreen }
                  : {},
              ]}
            />

            <Currency_Formatter
              value={Number(
                details?.category == 'card' ||
                  details?.category == 'advanced_card'
                  ? details?.amount / CARD_AMOUNT_DIVISOR
                  : details?.amount,
              )}
              currency={details?.currency === 'NGN' ? '₦' : '$'}
              textStlyes={[
                transaction_receipt_header_styles.bigTitle,
                details?.entry?.toLowerCase() === 'credit'
                  ? { color: COLORS.emeraldGreen }
                  : {},
              ]}
            />
          </View>

          <Text_Badge
            title={
              details?.status === 'completed'
                ? 'Successful'
                : details?.status === 'awaiting' ||
                    details?.status === 'pending' ||
                    details?.status === 'processing'
                  ? 'Transaction Processing'
                  : details?.status
            }
            titleColor={
              details?.entry?.toLowerCase() === 'credit'
                ? COLORS.emeraldGreen
                : COLORS.steelBlue
            }
            smallStatusContainer={[
              transaction_receipt_header_styles.smallStatusContainer,
              details?.entry?.toLowerCase() === 'credit'
                ? transaction_receipt_header_styles.smallStatusContainerCompleted
                : transaction_receipt_header_styles.smallStatusContainerProcessing,
            ]}
          />
        </View>

        <View style={transaction_receipt_header_styles.statusDateRow}>
          <App_Text
            title={moment(
              details.created_at ? details?.created_at : details?.timeStamp,
            ).format('MMM DD, YYYY hh:mm A')}
            style={transaction_receipt_header_styles.statusRowDate}
          />
        </View>
      </View>
    </View>
  );
};

export default Reciept_Header;
