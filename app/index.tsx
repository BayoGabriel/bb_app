import use_app_initialization from '@/api/models/use_app_initialization_model';
import { SPLASH_SCREEN } from '@/assets';
import { Fragment } from 'react';
import { Image, View } from 'react-native';

export default function HomeScreen() {
  const { width, height } = use_app_initialization();

  return (
    <Fragment>
      {/* <Pages_Layout_Wrapper> */}
      <View
        style={{
          justifyContent: 'center',
          alignContent: 'center',
          display: 'flex',
          width: width,
          height: height,
        }}
      >
        <Image
          source={SPLASH_SCREEN}
          style={{
            width: width,
            height: '100%',
            resizeMode: 'contain',
          }}
        />
      </View>
      {/* </Pages_Layout_Wrapper> */}
    </Fragment>
  );
}
