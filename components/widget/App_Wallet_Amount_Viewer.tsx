import { app_wallet_amount_viewer_styles } from '@/styles/components_styles/widget_styles/app_wallet_amount_viewer_styles';
import format_currency from '@/utils/format_currency';
import React from 'react';
import { Text, View } from 'react-native';
import Cirlce from '../ui/Circle';

const App_Wallet_Amount_Viewer = ({ amount }: any) => {
  return (
    <View style={app_wallet_amount_viewer_styles.secondRow}>
      {/* <AppText title="Payment Source" style={styles.paymentSourceStyle} /> */}
      <View style={app_wallet_amount_viewer_styles.thirdInnerRow}>
        <View style={app_wallet_amount_viewer_styles.fourthInnerRow}>
          <Cirlce size={10} />
          <Text
            style={app_wallet_amount_viewer_styles.secondInnerRowTitleStyle}
          >
            NGN Wallet
          </Text>
        </View>
        <Text
          style={app_wallet_amount_viewer_styles.secondInnerRowDesciptionStyle}
        >
          {`Balance = ₦${format_currency(amount).slice(4)}`}
        </Text>
      </View>
    </View>
  );
};

export default App_Wallet_Amount_Viewer;
