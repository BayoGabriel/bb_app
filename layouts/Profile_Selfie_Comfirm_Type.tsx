import App_Button from '@/components/ui/buttons/Button';
import { COLORS } from '@/constants/Colors';
import { profile_selfie_comfirm_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_comfirm_styles';
import { profile_selfie_comfirm_type_type } from '@/types/general_types/general_type';
import React from 'react';
import { View } from 'react-native';
import Body_Container from './Body_Container';

const Profile_Selfie_Comfirm_Type = ({
  onCancel,
  onContinue,
  navTitle,
  cancelTitle,
  extraComponent,
  height,
  disable,
}: profile_selfie_comfirm_type_type) => {
  return (
    <Body_Container
      navTitle={navTitle}
      modal={true}
      onPress={onCancel}
      titleStyle={{ color: COLORS.white }}
      MainContainer={{ backgroundColor: COLORS.black }}
      children={
        <View
          style={[
            profile_selfie_comfirm_styles.mainContainerComfirm,
            { height: height * 0.82 },
          ]}
        >
          <>{extraComponent}</>

          <View style={[profile_selfie_comfirm_styles.takeComfirmState]}>
            <App_Button
              onPress={onCancel}
              title={cancelTitle}
              style={profile_selfie_comfirm_styles.retake}
              titleColor={COLORS.steelBlue}
            />

            <App_Button
              onPress={onContinue}
              disable={disable}
              title="Confirm"
              style={profile_selfie_comfirm_styles.comfirm}
            />
          </View>
        </View>
      }
    />
  );
};

export default Profile_Selfie_Comfirm_Type;
