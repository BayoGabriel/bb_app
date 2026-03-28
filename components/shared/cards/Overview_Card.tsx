import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import { Paste_Icon } from '@/assets/svgs/Paste_Icon';
import Card_Wrapper from '@/components/layouts/Card_Wrapper';
import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import global_styles from '@/styles/general_styles/global_style';
import { overview_card_types } from '@/types/dashboard_types/dashboard_view_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import Overview_Card_Extention from '../Overview_Card_Extention';

const Overview_Card = ({
  setModalCurrency,
  loading,
  openQrCodeScanner,
  selectedCurrency,
}: overview_card_types) => {
  const { account } = dashboard_overview_model();

  return (
    <View style={{ flexDirection: 'row' }}>
      <View
        style={[
          global_styles.marginBottom5,
          overview_card_styles.virtualContainer,
        ]}
      >
        <Card_Wrapper
          container={overview_card_styles.container}
          imageAlign={overview_card_styles.bodyBGContent}
          contentStyle={overview_card_styles.contentContainer}
          children={
            <Overview_Card_Extention
              setModalCurrency={setModalCurrency}
              selectedCurrency={selectedCurrency}
              openQrCodeScanner={openQrCodeScanner}
              loading={loading}
              balance={`₦${account?.balance?.available || '0.00'}`}
              income={`₦${account?.balance?.current || '0.00'}`}
              pendingPayments={`₦${account?.balance?.debt || '0.00'}`}
              Icon_Function={Paste_Icon}
            />
          }
        />
      </View>
    </View>
  );
};

export default memo(Overview_Card);
