import { SIZES } from '@/constants/font_size';
import React from 'react';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';
import App_Text from './Text';
interface props {
  loading?: any;
  name?: string;
}
function User_Name({ loading, name }: props) {
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        // top: 0,
        gap: 13,
      }}
    >
      <App_Text title={name} style={styles.UserNameText} />
      {/* <Pressable
        // onPress={onPress}
        // disabled={disabled}
        style={[
          global_styles.LoginPinContainerViewInnerViewButton,
          // { opacity: disabled ? 0.5 : 1 }
          { borderWidth: 1 },
        ]}
      >
        <App_Text
          title={'Jerp Designs LTD'}
          style={global_styles.LoginPinContainerViewInnerViewButtonText}
        />

        {loading && (
          <Image
            source={Platform.OS === 'android' ? SPINNER_ANDROID : SUCCESS_GIF}
            style={{ width: 20, height: 20 }}
          />
        )}
      </Pressable> */}
    </View>
  );
}

export default User_Name;

const styles = ScaledSheet.create({
  UserNameText: {
    fontSize: SIZES.xlmedium,
    fontWeight: '500',
    // lineHeight: '22@ms'
  },
});
