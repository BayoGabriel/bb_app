import { Forward_Arrow, Pending_Payment_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

const Pending_Payment_Count = ({ count }: { count: number }) => {
  return (
    <Pressable
      onPress={() => {
        router.push('/dashboard/payment_collection/Pending_Payment');
      }}
      style={styles.topStyle}
    >
      <View style={[styles.flex, { gap: SIZES.small }]}>
        <View style={styles.icon}>
          <Pending_Payment_Icon />
        </View>
        <App_Text
          title="Pending Payments"
          style={{ color: COLORS.darkText, fontSize: SIZES.small }}
        />

        <View
          style={{
            backgroundColor: COLORS.count,
            borderRadius: SIZES.medium,
            width: 24,
            height: 22,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <App_Text
            title={count.toString()}
            style={{
              color: COLORS.white,
              fontSize: SIZES.small,
            }}
          />
        </View>
      </View>
      <View style={styles.flex}>
        <App_Text
          title="View All"
          style={{ color: COLORS.linkBlue, fontSize: SIZES.small }}
        />
        <View style={{ width: SIZES.small, height: SIZES.small }}>
          <Forward_Arrow color={COLORS.linkBlue} />
        </View>
      </View>
    </Pressable>
  );
};

export default Pending_Payment_Count;

const styles = StyleSheet.create({
  topStyle: {
    backgroundColor: COLORS.pendingPayment,
    padding: SIZES.miniSmall,
    borderRadius: SIZES.xlxLarge,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: SIZES.xLarge,
    height: SIZES.xLarge,
  },
});
