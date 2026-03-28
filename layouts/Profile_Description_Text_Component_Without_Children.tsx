import Aligned_Buttom_Button from '@/components/ui/buttons/AlignedButtomButton';
import { profile_description_text_component_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_description_text_component_styles';
import { profile_description_text_component_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Body_Container from './Body_Container';

const Profile_Description_Text_Component_Without_Children = ({
  children,
  navTitle,
  onPress,
  buttonTitle,
  disable = false,
  mainContainer,
  hasButton = true,
  rightImage,
  rightImageStyle,
  MainContainerStyle,
  App_Bar_Style,
  app_bar_main_Styles,
  buttonWrapperStyle,
}: profile_description_text_component_type) => {
  return (
    <Body_Container
      navTitle={navTitle}
      rightIImage={rightImage}
      rightImageStyle={rightImageStyle}
      MainContainer={MainContainerStyle}
      style={App_Bar_Style}
      app_bar_main_Styles={app_bar_main_Styles}
      children={
        <View
          style={[
            profile_description_text_component_style.mainContainer,
            mainContainer,
          ]}
        >
          {children}
        </View>
      }
      LowerContent={
        <>
          {/* AppButton component for upgrading account */}
          {hasButton && (
            <Aligned_Buttom_Button
              disable={disable}
              title={buttonTitle}
              onPress={onPress}
              buttonWrapperStyle={buttonWrapperStyle}
            />
          )}
        </>
      }
    />
  );
};

export default Profile_Description_Text_Component_Without_Children;
