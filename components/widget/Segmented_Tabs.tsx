import { segmented_tabs_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Segmented_Tabs: React.FC<segmented_tabs_props> = ({
  tabs,
  selectedIndex,
  onTabPress,
  containerStyle,
  activeTabStyle,
  inactiveTabStyle,
  textStyle,
}) => {
  return (
    <View style={[{ flexDirection: 'row' }, containerStyle]}>
      {tabs.map((item, index) => {
        let isActive =
          item?.value?.toString()?.toLowerCase() ===
          selectedIndex?.toString()?.toLowerCase();

        return (
          <TouchableOpacity
            key={item.value}
            onPress={() => onTabPress(item)}
            style={isActive ? activeTabStyle : inactiveTabStyle}
          >
            <Text style={textStyle}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Segmented_Tabs;
