import { Delete_Icon, Delete_Icon_State } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { delete_modal_reusable_styles } from '@/styles/components_styles/modal_builder_styles/delete_modal_reusable_styles';
import { delete_modal_reusable_build_props } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';

const Delete_Modal_Reusable_Build = ({
  closeDeleteModal,
  onPress,
  color,
  title,
  sub_title,
  firstText = 'Cancel',
  secondText = 'Confirm',
  titleColor,
  info_icon = false,
}: delete_modal_reusable_build_props) => {
  return (
    <View style={delete_modal_reusable_styles.content}>
      <View style={{ width: 48, height: 48 }}>
        {!info_icon ? <Delete_Icon /> : <Delete_Icon_State />}
      </View>
      <View style={delete_modal_reusable_styles.beneficiary}>
        <App_Text title={title} style={delete_modal_reusable_styles.title} />
        <App_Text
          title={sub_title}
          style={delete_modal_reusable_styles.subTitle}
        />
      </View>
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: 10,
          marginTop: 20,
        }}
      >
        <View style={{ width: '50%' }}>
          <App_Button
            style={{ backgroundColor: COLORS.buttonFaintBGColor }}
            title={firstText}
            onPress={closeDeleteModal}
            titleColor={COLORS.black}
          />
        </View>
        <View style={{ width: '50%' }}>
          <App_Button
            style={{ backgroundColor: color }}
            title={secondText}
            titleColor={titleColor}
            onPress={onPress}
          />
        </View>
      </View>
    </View>
  );
};

export default Delete_Modal_Reusable_Build;
