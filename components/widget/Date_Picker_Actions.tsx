import { COLORS } from '@/constants/Colors';
import { custom_date_model_style } from '@/styles/components_styles/modal_styles/custom_date_model_style';
import { date_picker_actions_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Date_Picker_Actions: React.FC<date_picker_actions_props> = ({
  onCancel,
  onConfirm,
  cancelText = 'Cancel',
  confirmText = 'Confirm',
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
      }}
    >
      <TouchableOpacity
        style={[
          custom_date_model_style.button,
          custom_date_model_style.pickerButton,
          { backgroundColor: COLORS.lightBlueBackground },
        ]}
        onPress={onCancel}
      >
        <Text
          style={[
            custom_date_model_style.buttonText,
            { color: COLORS.steelBlue },
          ]}
        >
          {cancelText}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          custom_date_model_style.button,
          custom_date_model_style.pickerButton,
        ]}
        onPress={onConfirm}
      >
        <Text
          style={[custom_date_model_style.buttonText, { color: COLORS.white }]}
        >
          {confirmText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Date_Picker_Actions;
