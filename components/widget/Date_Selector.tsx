import { custom_date_model_style } from '@/styles/components_styles/modal_styles/custom_date_model_style';
import { date_selector_props } from '@/types/components_types/widget_type';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Date_Selector: React.FC<date_selector_props> = ({
  label,
  selectedDate,
  onOpen,
}) => {
  return (
    <View style={custom_date_model_style.dateWrapper}>
      <Text style={custom_date_model_style.startDataTitle}>{label}</Text>

      <TouchableOpacity
        onPress={onOpen}
        style={custom_date_model_style.startDateContainer}
      >
        <Text style={custom_date_model_style.startDateTitle}>
          {selectedDate || 'Select Date'}
        </Text>

        <Ionicons name="chevron-forward-outline" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  );
};

export default Date_Selector;
