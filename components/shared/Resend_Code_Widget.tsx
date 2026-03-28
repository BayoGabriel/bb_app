import { LOADER_SPINNER } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { otp_screen_style } from '@/styles/auth_styles/otp_screen_style copy';
import { resend_code_props } from '@/types/components_types/shared_types';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

/**
 * A reusable component for handling the resend code logic.
 *
 * @param seconds - The countdown timer value.
 * @param onResend - Function to handle the resend action.
 */

const Resend_Code_Widget: React.FC<resend_code_props> = ({
  seconds,
  isRunning,
  loadResend,
  voiceCall,
  onResend,
  onOpenOptions,
}) => {
  const renderTimer = () => {
    const displaySeconds =
      seconds === 60 ? '00' : seconds < 10 ? `0${seconds}` : seconds;

    return (
      <App_Text
        style={[otp_screen_style.desciptionTitle, { color: COLORS.Primary }]}
        title={` ${seconds === 60 ? '01' : '00'}:${displaySeconds}`}
      />
    );
  };

  const renderResendOptions = () => (
    <View style={otp_screen_style.codeSender}>
      <TouchableOpacity onPress={onResend}>
        <App_Text
          style={[otp_screen_style.desciptionTitle, { color: COLORS.Primary }]}
          title=" Resend Code"
        />
      </TouchableOpacity>

      {voiceCall !== 1 && onOpenOptions && (
        <>
          <App_Text title="or" style={otp_screen_style.orDescription} />
          <TouchableOpacity onPress={onOpenOptions}>
            <App_Text
              style={[
                otp_screen_style.desciptionTitle,
                { color: COLORS.Primary },
              ]}
              title="Other Options"
            />
          </TouchableOpacity>
        </>
      )}
    </View>
  );

  return (
    <View style={[otp_screen_style.row2]}>
      <App_Text
        style={otp_screen_style.desciptionTitle}
        title={`Didn't receive code?`}
      />

      {!loadResend ? (
        !isRunning ? (
          renderResendOptions()
        ) : (
          renderTimer()
        )
      ) : (
        <Image
          source={LOADER_SPINNER}
          style={{ width: 17, height: 17, marginLeft: 4 }}
        />
      )}
    </View>
  );
};

export default Resend_Code_Widget;
