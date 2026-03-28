import App_Text from '@/components/ui/Text';
import App_Button from '@/components/ui/buttons/Button';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import { COLORS } from '@/constants/Colors';
import { profile_description_text_component_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_description_text_component_styles';
import { profile_selfie_comfirm_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_comfirm_styles';
import { profile_selfie_comfirm_type_type } from '@/types/general_types/general_type';
import React from 'react';
import { View } from 'react-native';
import Body_Container from './Body_Container';

const Profile_Comfirm_Screen_Type = ({
  onCancel,
  onContinue,
  navTitle,
  extraComponent,
  height,
  disable,
  comfirmButton,
  mainContainerStyle,
  title,
  content,
  mainContainer,
  mainContainerComfirm,
}: profile_selfie_comfirm_type_type) => {
  return (
    <Body_Container
      navTitle={navTitle}
      modal={true}
      onPress={onCancel}
      titleStyle={{ color: COLORS.white }}
      MainContainer={[{ backgroundColor: COLORS.black }, mainContainerStyle]}
      children={
        <View
          style={[
            profile_selfie_comfirm_styles.mainContainerComfirm,
            { height: height * 0.85 },
            mainContainerComfirm,
          ]}
        >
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
                    <>
                      {content && (
                        <App_Text
                          title={content}
                          style={
                            profile_description_text_component_style.subTextTitleStyle
                          }
                        />
                      )}
                    </>
                  }
                  gap={15}
                />
              }
              containerTwo={extraComponent}
              gap={35}
            />
          </View>
        </View>
      }
      LowerContent={
        <View style={profile_selfie_comfirm_styles.takeComfirmStateAdvanced}>
          <App_Button
            onPress={onContinue}
            disable={disable}
            title="Confirm"
            style={[
              profile_selfie_comfirm_styles.comfirm,
              { width: '100%' },
              comfirmButton,
            ]}
          />
        </View>
      }
    />
  );
};

export default Profile_Comfirm_Screen_Type;
