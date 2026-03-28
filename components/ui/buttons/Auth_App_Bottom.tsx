import global_styles from '@/styles/general_styles/global_style';
import sign_up_style from '@/styles/general_styles/sign_up';
import { auth_app_bottom_props } from '@/types/components_types/button_types';
import React, { memo } from 'react';
import { Platform, View } from 'react-native';
import App_Button from './Button';

function Auth_App_Bottom({
  bottomChild,
  buttonDiable,
  buttonPress,
  buttonPressLeft,
  buttonText,
  OneButton = true,
  buttonLeftText,
  buttonLeftDiable,
  want_button = true,
  isLoading,
}: auth_app_bottom_props) {
  return (
    <>
      <View
        style={Platform.OS === 'android' ? null : sign_up_style.bottomStyle}
      >
        <View style={sign_up_style.bottomStyleWrapper}>
          {bottomChild}

          {/* <TermsPolicyCheckbox /> */}
          {want_button && (
            <>
              {OneButton ? (
                <App_Button
                  title={buttonText}
                  disable={buttonDiable}
                  loading={isLoading}
                  onPress={buttonPress}
                />
              ) : (
                <View style={global_styles.ButtonRow}>
                  <App_Button
                    title={buttonLeftText}
                    disable={buttonLeftDiable}
                    loading={isLoading}
                    onPress={buttonPressLeft}
                  />
                  <App_Button
                    title={buttonText}
                    disable={buttonDiable}
                    loading={isLoading}
                    onPress={buttonPress}
                  />
                </View>
              )}
            </>
          )}
        </View>
      </View>
    </>
  );
}

export default memo(Auth_App_Bottom);
