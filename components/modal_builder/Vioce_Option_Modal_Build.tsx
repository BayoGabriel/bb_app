import { Information_Message } from '@/assets/svgs/Information_Message';
import { voice_option_modal } from '@/styles/components_styles/modal_builder_styles/voice_option_modal_builder_styles';
import React from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import App_Button from '../ui/buttons/Button';

export interface vioce_option_modal_build {
  handlePress: () => void;
  handlePressWhatsApp: () => void;
}

const Vioce_Option_Modal_Build = ({
  handlePress,
  handlePressWhatsApp,
}: vioce_option_modal_build) => {
  return (
    <>
      <View style={voice_option_modal.contentContainer}>
        <View style={voice_option_modal.topArea}>
          <View style={voice_option_modal.topAreaImage}>
            <Information_Message />
          </View>

          <View style={voice_option_modal.topAreaTextView}>
            <App_Text
              title="Didnt’t receive the SMS verification code?"
              style={voice_option_modal.topAreaText}
            />
          </View>
        </View>

        <View style={voice_option_modal.midArea}>
          <App_Text
            title={`The SMS verification code has been sent to your phone. If you didn't receive the code, please try voice verification OR receive code via whatsApp.`}
            style={voice_option_modal.midAreaTopText}
          />

          <View style={voice_option_modal.midAreaContent}>
            <App_Text
              title="Note: Please listen carefully to the voice message."
              style={voice_option_modal.midAreaContentText}
            />
          </View>
        </View>
      </View>
      <View style={[voice_option_modal.contentContainerWrapper]}>
        <View style={{ flexDirection: 'row' }}>
          <App_Button
            title="Call me"
            style={voice_option_modal.buttonContent}
            onPress={handlePress}
          />
          <App_Button
            title="WhatsApp"
            style={[
              voice_option_modal.buttonContent,
              { backgroundColor: '#209E40FF' },
            ]}
            onPress={handlePressWhatsApp}
          />
        </View>
        <View style={voice_option_modal.contentContainerWrapperBottom}></View>
      </View>
    </>
  );
};

export default Vioce_Option_Modal_Build;
