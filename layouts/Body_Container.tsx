import Content_Scroll_Wrapper from '@/components/layouts/Content_Scroll_Wrapper';
import Content_Without_Scroll_Wrapper from '@/components/layouts/Content_Without_Scroll_Wrapper';
import Header_Bar from '@/components/shared/Header_Bar';
import { profile_global_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_global_styles';
import { body_container_props } from '@/types/dashboard_types/general_dashboard_type';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';

const Body_Container: React.FC<body_container_props> = ({
  children,
  LowerContent,
  MainContainer,
  navTitle,
  contentStyleWrapper,
  onPress,
  titleStyle,
  AppBarStyle,
  UpperContent = true,
  rightIImage,
  rightImageStyle,
  remove_go_back,
  right_component,
  app_bar_main_Styles,
  scroll = true,
  closing = false,
  customView,
  custom,
}) => {
  return (
    <View style={[profile_global_styles.mainContainer, MainContainer]}>
      {/* Status bar */}
      <StatusBar style="dark" />

      {/* Reusable Header Bar */}
      <Header_Bar
        navTitle={navTitle}
        onPress={onPress}
        titleStyle={titleStyle}
        AppBarStyle={AppBarStyle}
        rightIImage={rightIImage}
        rightImageStyle={rightImageStyle}
        remove_go_back={remove_go_back}
        right_component={right_component}
        app_bar_main_Styles={app_bar_main_Styles}
        closing={closing}
        customView={customView}
        custom={custom}
      />

      {/* Reusable Content Wrapper */}
      {scroll ? (
        <Content_Scroll_Wrapper
          contentStyleWrapper={contentStyleWrapper}
          UpperContent={UpperContent}
          LowerContent={LowerContent}
        >
          {children}
        </Content_Scroll_Wrapper>
      ) : (
        <Content_Without_Scroll_Wrapper
          contentStyleWrapper={contentStyleWrapper}
          UpperContent={UpperContent}
          LowerContent={LowerContent}
        >
          {children}
        </Content_Without_Scroll_Wrapper>
      )}
    </View>
  );
};

export default Body_Container;
