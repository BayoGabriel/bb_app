import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import Overview_Card from '@/components/shared/cards/Overview_Card';
import { overview_index_styles } from '@/styles/dashboard_styles/OverviewIndexStyles';
import React, { Fragment, memo } from 'react';
import { useWindowDimensions, View } from 'react-native';

const Overview_Transaction_Card = () => {
  const { handleOpenQrCodeModal } = dashboard_overview_model();

  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <View
        style={[
          overview_index_styles?.rowContainer,
          { marginBottom: height <= 667 ? 5 : 5 },
        ]}
      >
        <Overview_Card
          //   selectCurrency={selectCurrency}
          //   modalRef={modalRef}
          //   localRef={localRef}
          //   calData={calData}
          //   lockPeriodApi={lockPeriodApi}
          openQrCodeScanner={() => handleOpenQrCodeModal()}
        />
      </View>
    </Fragment>
  );
};

export default memo(Overview_Transaction_Card);
