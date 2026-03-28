import Aligned_Buttom_Button from '@/components/ui/buttons/AlignedButtomButton';
import App_Text from '@/components/ui/Text';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import { COLORS } from '@/constants/Colors';
import { profile_description_text_component_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_description_text_component_styles';
import { profile_description_text_component_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Body_Container from './Body_Container';

const Profile_Description_Wrapper = ({
  children,
  title,
  navTitle,
  content,
  onPress,
  buttonTitle,
  disable = false,
  mainContainer,
  hasButton = true,
  rightImage,
  rightImageStyle,
  Major_Main_Container_Style,
}: profile_description_text_component_type) => {
  return (
    <Body_Container
      navTitle={navTitle}
      rightIImage={rightImage}
      rightImageStyle={rightImageStyle}
      MainContainer={[
        { backgroundColor: COLORS.white },
        Major_Main_Container_Style,
      ]}
      children={
        <View
          style={[
            profile_description_text_component_style.mainContainer,
            mainContainer,
          ]}
        >
          <App_Gap_Content_Seperator
            containerOne={
              <App_Gap_Content_Seperator
                containerOne={
                  <>
                    {title && (
                      <App_Text
                        title={title}
                        style={
                          profile_description_text_component_style.textTitleStyle
                        }
                      />
                    )}
                  </>
                }
                containerTwo={
                  <App_Text
                    title={content}
                    style={
                      profile_description_text_component_style.subTextTitleStyle
                    }
                  />
                }
                gap={15}
              />
            }
            containerTwo={children}
            gap={35}
          />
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
            />
          )}
        </>
      }
    />
  );
};

export default Profile_Description_Wrapper;
