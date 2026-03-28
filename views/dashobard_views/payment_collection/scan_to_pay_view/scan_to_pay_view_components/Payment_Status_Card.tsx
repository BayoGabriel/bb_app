import React from 'react';
import { StyleSheet, View } from 'react-native';
import Payment_Status_Content from './Payment_Status_Content';

const Payment_Status_Card = ({
  status,
  time,
}: {
  status: string;
  time?: string;
}) => {
  return (
    <View style={payment_status_styles.card}>
      <View style={payment_status_styles.row}>
        <Payment_Status_Content status={status} time={time} />
      </View>
    </View>
  );
};

export const payment_status_styles = StyleSheet.create({
  card: { justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default Payment_Status_Card;
