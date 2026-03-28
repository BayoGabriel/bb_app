import { header_bar_props } from '@/types/dashboard_types/general_dashboard_type';
import React, { memo } from 'react';
import { View } from 'react-native';
import App_Bar from './App_Bar';

const Header_Bar: React.FC<header_bar_props> = ({
  navTitle,
  titleStyle,
  AppBarStyle,
  rightIImage,
  back_arrow,
  remove_go_back,
  right_component,
  app_bar_main_Styles,
  closing,
  onPress,
  customView,
  custom,
}) => {
  return (
    <View style={[{ paddingHorizontal: 0 }, app_bar_main_Styles]}>
      <App_Bar
        title={navTitle}
        leadingIcon
        hideTrailing={false}
        titleStyle={titleStyle}
        style={AppBarStyle}
        IconTrail={rightIImage}
        back_arrow={back_arrow}
        remove_go_back={remove_go_back}
        right_component={right_component}
        closing={closing}
        onPress={onPress}
        customView={customView}
        custom={custom}
      />
    </View>
  );
};

export default memo(Header_Bar);
