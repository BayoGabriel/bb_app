import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { overview_card_extention_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import Overview_Available_Balance from '../widget/Overview_Available_Balance';
import Overview_Currency_Switcher_With_Scanner from '../widget/Overview_Currency_Switcher_With_Scanner';
import Overview_Income_And_Payments from '../widget/Overview_Income_And_Payments';

const Overview_Card_Extention: React.FC<overview_card_extention_props> = ({
  setModalCurrency,
  selectedCurrency,
  openQrCodeScanner,
  loading,
  balance,
  income,
  pendingPayments,
  Icon_Function,
  containerStyle,
}) => {
  return (
    <View style={[overview_card_styles.childrenWrapper, containerStyle]}>
      <Overview_Currency_Switcher_With_Scanner
        setModalCurrency={setModalCurrency}
        selectedCurrency={selectedCurrency}
        openQrCodeScanner={openQrCodeScanner}
        icon_funct={true}
        Icon_Function={Icon_Function}
      />

      <View style={{ gap: 20 }}>
        <Overview_Available_Balance loading={loading} balance={balance} />

        <Overview_Income_And_Payments
          loading={loading}
          income={income}
          pendingPayments={pendingPayments}
        />
      </View>
    </View>
  );
};

export default memo(Overview_Card_Extention);
