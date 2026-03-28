import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { overview_currency_switcher_with_scanner_props } from '@/types/components_types/widget_type';
import React, { memo } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Currency_Switch from '../ui/Currency_Switch';

const Overview_Currency_Switcher_With_Scanner: React.FC<
  overview_currency_switcher_with_scanner_props
> = ({
  setModalCurrency,
  selectedCurrency,
  openQrCodeScanner,
  containerStyle,
  imageStyle,
  iconSource,
  icon_funct = false,
  Icon_Function,
}) => {
  return (
    <View
      style={[
        { flexDirection: 'row', justifyContent: 'space-between' },
        containerStyle,
      ]}
    >
      <Currency_Switch
        setModalCurrency={setModalCurrency}
        selectedCurrency={selectedCurrency}
      />
      <TouchableOpacity onPress={openQrCodeScanner}>
        {icon_funct ? (
          <View style={{ width: 31, height: 30 }}>
            <Icon_Function />
          </View>
        ) : (
          <Image
            source={iconSource}
            style={[overview_card_styles.switchScanImage, imageStyle]}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default memo(Overview_Currency_Switcher_With_Scanner);
