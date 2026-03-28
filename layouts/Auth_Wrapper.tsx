import Title_Content_Pair from '@/components/shared/Title_Content_Pair';
import Auth_App_Bottom from '@/components/ui/buttons/Auth_App_Bottom';
import Animation from '@/components/widget/Animation';
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import sign_up_style from '@/styles/general_styles/sign_up';
import { auth_wrapper_props } from '@/types/general_types/general_type';
import React, { memo } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
  View,
} from 'react-native';
import Auth_Template from './Auth_Template';

const Auth_Wrapper = ({
  onboardTitle,
  donutIcon,
  pageLabelDescription,
  pageLabelTitle,
  buttonLeftDiable,
  buttonLeftText,
  topChild,
  bottomChild,
  OneButton,
  buttonDiable,
  buttonPress,
  buttonPressLeft,
  buttonText = 'Continue',
  want_button,
  hideTrailing,
  remove_go_back,
  functions_id,
  num,
}: auth_wrapper_props) => {
  const { height } = useWindowDimensions();
  return (
    <Auth_Template
      title={onboardTitle}
      hideGoBack={true}
      hideTrailing={hideTrailing}
      remove_go_back={remove_go_back}
      IconTrail={donutIcon}
      licenced={true}
      functions_id={functions_id}
      num={num}
    >
      <View style={{ height: height * 0.8, position: 'relative' }}>
        <View
          style={[
            sign_up_style.top,
            { marginTop: 0, height: '100%', gap: 130 },
          ]}
        >
          <Animation
            style={{ height: '100%' }}
            Component={
              <View style={sign_up_style.gapTwoWrapper}>
                <Title_Content_Pair
                  title={pageLabelTitle}
                  content={pageLabelDescription || ''}
                  titleStyle={OTP_Screen_Style.titleStyle}
                  contentStyle={OTP_Screen_Style.desciptionTitle}
                  gap={15}
                />

                <View>{topChild}</View>
              </View>
            }
          />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ position: 'absolute', bottom: 0, width: '100%' }}
        >
          <Animation
            Component={
              <Auth_App_Bottom
                OneButton={OneButton}
                buttonDiable={buttonDiable}
                buttonText={buttonText}
                buttonLeftText={buttonLeftText}
                buttonLeftDiable={buttonLeftDiable}
                buttonPress={buttonPress}
                buttonPressLeft={buttonPressLeft}
                bottomChild={bottomChild}
                want_button={want_button}
              />
            }
          />
        </KeyboardAvoidingView>
      </View>
    </Auth_Template>
  );
};

export default memo(Auth_Wrapper);
