import { app_select_business_type_style } from '@/styles/components_styles/modal_styles/app_select_business_type_styles';
import { business_type_item_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Business_Type_Item_Selection = ({
  item,
  onPress,
  style,
}: business_type_item_props) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      style={[app_select_business_type_style.containerItem, style]}
    >
      <View style={app_select_business_type_style.balanceContainer}>
        <View style={app_select_business_type_style.innerBalanceContainer}>
          <View>
            <Text style={app_select_business_type_style.balanceStyleAmount}>
              {item?.label}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Business_Type_Item_Selection;
