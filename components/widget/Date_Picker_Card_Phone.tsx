import { custom_date_model_style } from '@/styles/components_styles/modal_styles/custom_date_model_style';
import { date_picker_card_props } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import Date_Selector from './Date_Selector';

const Date_Picker_Card: React.FC<date_picker_card_props> = ({
  getDateOne,
  setShowDateIndicator,
  setOpen,
  onConfirm,
  sendDateOne,
}) => {
  return (
    <View style={custom_date_model_style.contentContainer}>
      <View style={custom_date_model_style.contentWrapper}>
        <Date_Selector
          label="Date"
          selectedDate={getDateOne}
          onOpen={() => {
            setShowDateIndicator('one');
            setOpen(true);
          }}
        />
      </View>

      <App_Button
        onPress={() => (onConfirm ? onConfirm(getDateOne, sendDateOne) : null)}
        title="Confirm"
      />
    </View>
  );
};

export default Date_Picker_Card;
