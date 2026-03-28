import App_Text from '@/components/ui/Text';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import React from 'react';
import { View } from 'react-native';
import Recent_Activities_Child from './Recent_Activities_Child';

const Recent_Activities = () => {
  return (
    <View style={send_money_style.topContainer}>
      <View style={global_styles.width}>
        <View style={global_styles.marginBottom20}>
          <View
            style={[
              global_styles.rowSpaceBetween,
              global_styles.width,
              global_styles.spacingBottom,
            ]}
          >
            <App_Text title={'Recent Activities'} style={send_money_style.recentStyle} />
          </View>
        </View>
        <Recent_Activities_Child beneficiaryData={[]} isLoading={false} />
      </View>
    </View>
  );
};

export default Recent_Activities;
