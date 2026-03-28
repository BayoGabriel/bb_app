import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { payment_details_card_styles } from '@/styles/dashboard_styles/payment_collection_styles/payment_detail_card_styles';
import { payment_detail_card_type } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';

const Payment_Detail_Card = ({ details, title }: payment_detail_card_type) => {
  return (
    <View style={payment_details_card_styles.card}>
      {title && (
        <App_Text title={title} style={payment_details_card_styles.title} />
      )}

      {details?.map((item, index) => (
        <View key={index} style={payment_details_card_styles.row}>
          <App_Text
            title={item?.label}
            style={payment_details_card_styles.leftText}
          />

          {item?.currency ? (
            <Currency_Formatter
              value={item?.value}
              currency={'₦'}
              textStlyes={payment_details_card_styles.rightText}
            />
          ) : item?.type === 'copy' ? (
            <Currency_Formatter
              value={item?.value}
              currency={'₦'}
              textStlyes={payment_details_card_styles.rightText}
            />
          ) : typeof item?.value === 'string' ||
            typeof item?.value === 'number' ? (
            <App_Text
              title={String(item?.value)}
              style={payment_details_card_styles.rightText}
            />
          ) : (
            item?.value
          )}
        </View>
      ))}
    </View>
  );
};

export default Payment_Detail_Card;
