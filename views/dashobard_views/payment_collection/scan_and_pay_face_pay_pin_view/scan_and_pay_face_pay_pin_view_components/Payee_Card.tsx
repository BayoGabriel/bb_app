import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const Payee_Card = ({
  name,
  accountNumber,
  icon,
}: {
  name: string;
  accountNumber: string;
  icon: any;
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.lightBlue,
        padding: SIZES.small,
        marginBottom: SIZES.large,
        gap: SIZES.large,
        borderRadius: SIZES.lmxLarge,
      }}
    >
      <View style={{ width: 60, height: 60 }}>
        <>{icon}</>
      </View>
      <View style={{ gap: 4 }}>
        <App_Text
          title="Transfer From"
          style={{
            fontWeight: 'normal',
            fontSize: SIZES.small,
            color: COLORS.lightBlack,
          }}
        />
        <App_Text
          title={name}
          style={{
            fontWeight: '600',
            fontSize: SIZES.medium,
            color: COLORS.midnightBlue,
          }}
        />
        <App_Text
          title={`Boldswitch | ${accountNumber}`}
          style={{
            fontWeight: 500,
            fontSize: SIZES.miniSmall,
            color: COLORS.steelBlue,
          }}
        />
      </View>
    </View>
  );
};

export default Payee_Card;

const styles = StyleSheet.create({});
