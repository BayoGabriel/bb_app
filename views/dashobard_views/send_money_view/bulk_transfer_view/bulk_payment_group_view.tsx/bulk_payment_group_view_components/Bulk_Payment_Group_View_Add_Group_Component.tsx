import bulk_payment_group_model from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_group_model';
import Global_App_Button from '@/components/ui/buttons/Global_App-Button';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Bulk_Payment_Group_View_Add_Group_Component = () => {
  const { handleOpenAddGroup } = bulk_payment_group_model();
  return (
    <Fragment>
      <View style={bulk_transfer_styles.emptyContainer}>
        <App_Text
          title={`Payment group has not been added yet.`}
          style={bulk_transfer_styles.beginStyle}
        />
        <View style={bulk_transfer_styles.buttonContainer}>
          <Global_App_Button
            title={'Create Group'}
            width={'66%'}
            style={bulk_transfer_styles.addPaymentButton}
            titleColor={COLORS.RareBlue}
            onPress={handleOpenAddGroup}
          />
        </View>

        <View style={{ flex: 0.2 }} />
      </View>
    </Fragment>
  );
};

export default Bulk_Payment_Group_View_Add_Group_Component;
