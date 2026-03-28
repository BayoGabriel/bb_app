import { Success_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import global_styles from '@/styles/general_styles/global_style';
import sign_up_style from '@/styles/general_styles/sign_up';
import { success_wrapper_props } from '@/types/outter_types';
import { Fragment, memo, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
  View,
} from 'react-native';
import Title_Content_Pair from '../components/shared/Title_Content_Pair';
import Auth_App_Bottom from '../components/ui/buttons/Auth_App_Bottom';
import Animation from '../components/widget/Animation';

function Success_Wrapper({
  title,
  subTitle,
  handleButtonPress,
}: success_wrapper_props) {
  const [seconds, setSeconds] = useState<number>(60);

  useEffect(() => {
    if (seconds <= 0) {
      return;
    }

    const timerId = setInterval(() => setSeconds((prev) => prev - 1), 1000);
    return () => clearInterval(timerId);
  }, [seconds]);

  const { height } = useWindowDimensions();
  return (
    <Fragment>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          backgroundColor: COLORS.white,
          flex: 1,
        }}
      >
        <View style={{ height: height * 0.98 }}>
          <View
            style={[
              sign_up_style.top,
              {
                marginTop: 0,
                gap: 130,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            <Animation
              Component={
                <View style={sign_up_style.gapTwoWrapper}>
                  <View>
                    <View style={global_styles.center}>
                      <Success_Icon />
                    </View>
                  </View>
                  <Title_Content_Pair
                    title={title}
                    content={subTitle || ''}
                    containerStyle={{
                      alignItems: 'center',
                      top: 50,
                    }}
                    titleStyle={[sign_up_style.titleStyle]}
                    contentStyle={[
                      sign_up_style.subTitleStyle,
                      {
                        textAlign: 'center',
                        paddingHorizontal: 50,
                      },
                    ]}
                    gap={15}
                  />
                </View>
              }
            />
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <Animation
              Component={
                <Auth_App_Bottom
                  OneButton={true}
                  buttonDiable={false}
                  buttonText={'Proceed'}
                  buttonPress={handleButtonPress}
                />
              }
            />
          </KeyboardAvoidingView>
        </View>
      </View>
    </Fragment>
  );
}

export default memo(Success_Wrapper);
