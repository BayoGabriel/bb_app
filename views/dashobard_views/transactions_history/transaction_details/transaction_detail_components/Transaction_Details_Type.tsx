import { Copy_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import Text_With_Icon from '@/components/widget/Text_With_Icon';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import { Pressable, View } from 'react-native';

export const Transaction_Details_By_Case = (
  case_type: string,
  data: Record<string, any>,
  discount?: boolean
) => {
  switch (case_type) {
    case 'transfer':
      return {
        details1: [
          {
            label: 'Recipient:',
            value: (
              <Text_And_Loading_Text
                firstText={data?.recipient_name || '-'}
                secondText={data?.recipient_account || ''}
                firstTextStyle={{
                  fontSize: SIZES.miniSmall,
                  color: COLORS.midnightBlue,
                  FontWeight: '500',
                }}
                secondTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.greyBlue,
                  FontWeight: '400',
                }}
              />
            ),
          },
          {
            label: 'Sender:',
            value: (
              <Text_And_Loading_Text
                firstText={data?.sender_name || '-'}
                secondText={data?.sender_account || ''}
                firstTextStyle={{
                  fontSize: SIZES.miniSmall,
                  color: COLORS.midnightBlue,
                  FontWeight: '500',
                }}
                secondTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.greyBlue,
                  FontWeight: '400',
                }}
              />
            ),
          },
        ],
        details2: [
          { label: 'Transaction Type', value: data?.transaction_type || '-' },
          { label: 'Note', value: data?.note || '-' },
          {
            label: 'Fees amount',
            value: (
              <Currency_Formatter value={data?.fees_amount || 0} currency="₦" />
            ),
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    case 'funding':
      return {
        details1: [
          {
            label: 'Sender:',
            value: (
              <Text_And_Loading_Text
                firstText={data?.source_account_name || '-'}
                secondText={`${data?.source_bank_name || ''} | ${
                  data?.source_account_number || ''
                }`}
                firstTextStyle={{
                  fontSize: SIZES.miniSmall,
                  color: COLORS.midnightBlue,
                  FontWeight: '500',
                }}
                secondTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.greyBlue,
                }}
              />
            ),
          },
          {
            label: 'Recipient:',
            value: (
              <Text_And_Loading_Text
                firstText={data?.sender_name || '-'}
                secondText={data?.sender_account || ''}
                firstTextStyle={{
                  fontSize: SIZES.miniSmall,
                  color: COLORS.midnightBlue,
                  FontWeight: '500',
                }}
                secondTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.greyBlue,
                }}
              />
            ),
          },
        ],
        details2: [
          {
            label: 'Transaction Type',
            value: data?.transaction_type || 'Funding',
          },
          { label: 'Note', value: data?.note || '-' },
          {
            label: 'Fees amount',
            value: (
              <Currency_Formatter value={data?.fees_amount || 0} currency="₦" />
            ),
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    case 'airtime':
      return {
        details1: [
          {
            label: 'Amount',
            value: (
              <Currency_Formatter value={data?.amount || 0} currency="₦" />
            ),
          },
          ...(discount
            ? [
                {
                  label: 'Discount',
                  value: (
                    <Currency_Formatter
                      value={data?.discount || 0}
                      currency="₦"
                    />
                  ),
                },
              ]
            : []),
          {
            label: 'Cashback Earned',
            value: (
              <Currency_Formatter
                textStlyes={{ color: COLORS.turquoiseGreen }}
                value={data?.cashback_earned || 0}
                currency="₦"
              />
            ),
          },
        ],
        details2: [
          { label: 'Recipient Mobile', value: data?.recipient_mobile || '-' },
          {
            label: 'Fees Amount',
            value: (
              <Currency_Formatter value={data?.fees_amount || 0} currency="₦" />
            ),
          },
          {
            label: 'Transaction Type',
            value: data?.transaction_type || 'Airtime',
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    case 'data':
      return {
        details1: [
          { label: 'Mobile Number:', value: data?.phone_number || '-' },
          { label: 'Network:', value: data?.network || '-' },
          { label: 'Plan:', value: data?.plan || '-' },
        ],
        details2: [
          {
            label: 'Amount',
            value: (
              <Currency_Formatter value={data?.amount || 0} currency="₦" />
            ),
          },
          {
            label: 'Cashback Earned',
            value: (
              <Currency_Formatter
                textStlyes={{ color: COLORS.turquoiseGreen }}
                value={data?.cashback_earned || 0}
                currency="₦"
              />
            ),
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    case 'cable':
      return {
        details1: [
          {
            label: 'Smart Card Detail',
            value: (
              <Text_And_Loading_Text
                firstText={data?.recipient_name || '-'}
                secondText={
                  <View>
                    <App_Text
                      title={data?.cable_type || ''}
                      style={account_details_styles.text}
                    />
                    <App_Text
                      title={data?.cable_number || ''}
                      style={account_details_styles.text}
                    />
                  </View>
                }
                firstTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.primaryBlack,
                }}
                secondTextStyle={{
                  fontSize: SIZES.small,
                  color: COLORS.greyBlue,
                }}
              />
            ),
          },
        ],
        details2: [
          {
            label: 'Package',
            value: data?.package,
          },
          {
            label: 'Transaction Type',
            value: data?.transaction_type || 'Tv Cable',
          },
          {
            label: 'Fees amount',
            value: (
              <Currency_Formatter value={data?.fees_amount || 0} currency="₦" />
            ),
          },
          {
            label: 'Cashback Earned',
            value: (
              <Currency_Formatter
                textStlyes={{ color: COLORS.turquoiseGreen }}
                value={data?.cashback_earned || 0}
                currency="₦"
              />
            ),
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    case 'bill':
      return {
        details1: [
          { label: 'Bill Type:', value: data?.bill_type || '-' },
          { label: 'Meter Number:', value: data?.meter_number || '-' },
        ],
        details2: [
          {
            label: 'Amount',
            value: (
              <Currency_Formatter value={data?.amount || 0} currency="₦" />
            ),
          },
          {
            label: 'Cashback Earned',
            value: (
              <Currency_Formatter
                textStlyes={{ color: COLORS.turquoiseGreen }}
                value={data?.cashback_earned || 0}
                currency="₦"
              />
            ),
          },
          { label: 'Transaction Date', value: data?.transaction_date || '-' },
          {
            label: 'TxID',
            value: (
              <Text_With_Icon
                text={data?.txid || '-'}
                containerStyle={account_details_styles.container}
                textStyle={account_details_styles.text}
                Icon={
                  <Pressable
                    onPress={() => {
                      copy_to_clipboard(data?.txid);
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
        ],
      };

    default:
      return { details1: [], details2: [] };
  }
};
