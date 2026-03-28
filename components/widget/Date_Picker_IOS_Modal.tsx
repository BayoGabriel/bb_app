import { custom_date_model_style } from '@/styles/components_styles/modal_styles/custom_date_model_style';
import { date_picker_modal_props } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import Date_Selector from './Date_Selector';

const Date_Picker_IOS_Modal: React.FC<date_picker_modal_props> = ({
  getDateOne,
  setShowDateIndicator,
  setOpen,
  onClear,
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

      <View style={custom_date_model_style.bottonbottom}>
        <App_Button
          titleColor="#4682B4" // steel blue
          backgroundColor="#B0C4DE" // light blue
          width="40%"
          height={50}
          onPress={onClear}
          title="Clear Time"
        />

        <App_Button
          width="55%"
          height={50}
          onPress={() =>
            onConfirm ? onConfirm(getDateOne, sendDateOne) : null
          }
          title="Confirm"
        />
      </View>
    </View>
  );
};

export default Date_Picker_IOS_Modal;
