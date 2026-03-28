import { Delete_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { delete_group_styles } from '@/styles/dashboard_styles/bulk_transfer_styles/delete_group_styles';
import { delete_modal_props } from '@/types/components_types/modal_type';
import React from 'react';
import { View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';

const Refund_Modal_Content = ({
  closeDeleteModal,
  onPress,
  description,
  title,
}: delete_modal_props) => {
  return (
    <View style={delete_group_styles.content}>
      <View style={{ width: 48, height: 48 }}>
        <Delete_Icon />
      </View>
      <View style={delete_group_styles.beneficiary}>
        <App_Text title={title} style={delete_group_styles.title} />
        <App_Text title={description} style={delete_group_styles.subTitle} />
      </View>
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: 10,
          marginBottom: 20,
        }}
      >
        <View style={{ width: '50%' }}>
          <App_Button
            style={{ backgroundColor: COLORS.buttonFaintBGColor }}
            title="Go Back"
            onPress={closeDeleteModal}
            titleColor={COLORS.black}
          />
        </View>
        <View style={{ width: '50%' }}>
          <App_Button
            style={{ backgroundColor: COLORS.perlRed }}
            title="Yes, Cancel"
            onPress={onPress}
          />
        </View>
      </View>
    </View>
  );
};

export default Refund_Modal_Content;
