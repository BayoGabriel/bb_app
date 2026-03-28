import { voice_call_modal_styles } from '@/styles/components_styles/modal_styles/voice_call_modal_styles';
import { verification_fallback_messageProps } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';

export const Verification_Fallback_Message: React.FC<
  verification_fallback_messageProps
> = ({
  titleText = 'Didn’t receive the SMS verification code?',
  descriptionText = "The SMS verification code has been sent to your phone. If you didn't receive the code, please try voice verification OR receive code via WhatsApp.",
  noteText = 'Note: Please listen carefully to the voice message.',
  ImageComponent,
}) => {
  return (
    <View style={voice_call_modal_styles.contentContainer}>
      <View style={voice_call_modal_styles.topArea}>
        <View style={voice_call_modal_styles.topAreaImage}>
          {ImageComponent}
        </View>

        <View style={voice_call_modal_styles.topAreaTextView}>
          <App_Text
            title={titleText}
            style={voice_call_modal_styles.topAreaText}
          />
        </View>
      </View>

      <View style={voice_call_modal_styles.midArea}>
        <App_Text
          title={descriptionText}
          style={voice_call_modal_styles.midAreaTopText}
        />

        <View style={voice_call_modal_styles.midAreaContent}>
          <App_Text
            title={noteText}
            style={voice_call_modal_styles.midAreaContentText}
          />
        </View>
      </View>
    </View>
  );
};
