import settings from '@/config/settings';
import sign_up_style from '@/styles/general_styles/sign_up';
import * as WebBrowser from 'expo-web-browser';
import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import App_Text from '../ui/Text';

const Terms_Policy_Checkbox = () => {
  return (
    <View style={sign_up_style.conditionSelection}>
      <View style={[sign_up_style.termStyle, { flexWrap: 'wrap' }]}>
        <App_Text
          title="By Creating An Account, I agree to Boldswitch’s  "
          style={sign_up_style.termStyle}
        />

        <Pressable
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={async () =>
            await WebBrowser.openBrowserAsync(`${settings.website_url}/terms`)
          }
        >
          <App_Text
            title="Terms & Condition "
            style={[sign_up_style.termStyle, sign_up_style.termStyleLink]}
          />
        </Pressable>

        <App_Text title="and " style={sign_up_style.termStyle} />

        <Pressable
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={async () =>
            await WebBrowser.openBrowserAsync(
              `${settings.website_url}/privacy-policy`,
            )
          }
        >
          <App_Text
            title="Privacy Policy"
            style={[sign_up_style.termStyle, sign_up_style.termStyleLink]}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default memo(Terms_Policy_Checkbox);
