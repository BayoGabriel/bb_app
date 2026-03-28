import { discount_toggle_card } from '@/styles/components_styles/widget_styles/discount_toggle_card';
import { discount_application_type } from '@/types/components_types/widget_type';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Discount_Application = ({
  AppLyClick,
  ApplyImage,
  title,
  deletes,
  deleteContainerStyle,
  widget,
}: discount_application_type) => {
  return (
    <TouchableOpacity
      onPress={AppLyClick}
      style={[discount_toggle_card.containers, deleteContainerStyle]}
    >
      <View style={discount_toggle_card.containersController}>
        <Image
          source={ApplyImage}
          style={discount_toggle_card.containersControllerImage}
        />

        <App_Text
          title={title}
          style={discount_toggle_card.containersControllerTitle}
        />
      </View>

      {deletes && <>{widget}</>}
    </TouchableOpacity>
  );
};

export default Discount_Application;

export const Discount_Application_Icon_Click = ({
  ApplyImage,
  title,
  deletes,
  deleteContainerStyle,
  widget,
  image_value = false,
}: discount_application_type) => {
  return (
    <View style={[discount_toggle_card.containers, deleteContainerStyle]}>
      <View style={discount_toggle_card.containersController}>
        {image_value ? (
          <View style={{ width: 20, height: 20 }}>
            <ApplyImage />
          </View>
        ) : (
          <Image
            source={ApplyImage}
            style={discount_toggle_card.containersControllerImage}
          />
        )}

        <App_Text
          title={title}
          style={discount_toggle_card.containersControllerTitle}
        />
      </View>

      {deletes && <>{widget}</>}
    </View>
  );
};
