import Text_Banner from '@/components/widget/Text_Banner';
import { COLORS } from '@/constants/Colors';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import global_styles from '@/styles/general_styles/global_style';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Bill_Airtime_Banner = () => {
  return (
    <Fragment>
      <View style={bill_airtime_styles.topContainer}>
        <View style={global_styles.width}>
          <Text_Banner
            containerBackgroundColor={COLORS.billsBanner}
            justifyContentOff={false}
            leadingIcon
            title="When you pay for bills on Bold"
            titleColor={COLORS.black}
            leadingIconBackgroundColor={COLORS.backgroundDarkColor}
            desciption="2% Cashback"
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Bill_Airtime_Banner;
