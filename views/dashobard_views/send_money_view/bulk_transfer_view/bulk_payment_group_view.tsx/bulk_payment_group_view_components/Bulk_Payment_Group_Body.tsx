import App_Text from '@/components/ui/Text';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Bulk_Payment_Group_Body = () => {
  return (
    <Fragment>
      <View style={[bulk_transfer_styles.topContainer]}>
        <View>
          <App_Text
            title={`Effortlessly transfer money in bulk with just a few clicks.`}
            style={bulk_transfer_styles.topTitleStyle}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Bulk_Payment_Group_Body;
