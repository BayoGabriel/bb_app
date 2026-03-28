import { Loader_Successful_Icon, Major_Successful_Icon } from '@/assets';
import { SIZES } from '@/constants/font_size';
import { successful_screen_modal_styles } from '@/styles/components_styles/widget_styles/successful_screen_modal_styles';
import { successful_screen_type } from '@/types/components_types/modal_type';
import { StatusBar } from 'expo-status-bar';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import App_Button from '../ui/buttons/Button';

const Successful_Screen = ({
  title,
  text,
  subButtonText,
  buttonText,
  subButtonPress,
  buttonPress,
  buttonStyle,
  subButtonStyle,
  titleStyle,
  textStyle,
  showSubButton,
  titleColorButton,
  tittleColorSubButton,
  successful = true,
}: successful_screen_type) => {
  const [loading, setLoading] = useState(false);

  return (
    <View style={successful_screen_modal_styles.container}>
      <StatusBar style="auto" />
      <View />
      <View style={successful_screen_modal_styles.top}>
        {successful ? (
          <MotiView
            style={{ width: 100, height: 100 }}
            from={{ opacity: 0, translateY: 50 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 100 }}
          >
            <Major_Successful_Icon />
          </MotiView>
        ) : (
          <MotiView
            style={{ width: 100, height: 100 }}
            from={{ opacity: 0, translateY: 50 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 100 }}
          >
            <Loader_Successful_Icon />
          </MotiView>
        )}
        <MotiView
        // from={{ opacity: 0, translateY: 50 }}
        // animate={{ opacity: 1, translateY: 0 }}
        // transition={{ delay: 200 }}
        >
          <View>
            <App_Text
              title={title}
              style={[
                {
                  fontSize: SIZES.medium,
                  textAlign: 'center',
                },
                titleStyle,
              ]}
            />
            <App_Text
              style={[
                successful_screen_modal_styles.desciptionTitle,
                {
                  fontSize: SIZES.miniSmall,
                  marginBottom: 5,
                  marginTop: 5,
                  textAlign: 'center',
                },
                textStyle,
              ]}
              title={text}
            />
          </View>
        </MotiView>
      </View>

      <MotiView
        // from={{ opacity: 0, translateY: 50 }}
        // animate={{ opacity: 1, translateY: 0 }}
        // transition={{ delay: 300 }}
        style={{ gap: 20 }}
      >
        {showSubButton && (
          <App_Button
            title={subButtonText || ''}
            loading={loading}
            onPress={subButtonPress}
            backgroundColor={subButtonStyle}
            titleColor={tittleColorSubButton}
          />
        )}

        <App_Button
          title={buttonText}
          loading={loading}
          onPress={buttonPress}
          backgroundColor={buttonStyle}
          titleColor={titleColorButton}
        />
      </MotiView>
    </View>
  );
};

export default Successful_Screen;
