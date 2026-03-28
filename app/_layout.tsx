import { COLORS } from '@/constants/Colors';
import Root_Layout_Wrapper from '@/layouts/Root_Layout_Config';
import { Root_Screens_Navigation } from '@/routes_details/Root_Screen_Config';
import * as NavigationBar from 'expo-navigation-bar';
import { Fragment, useEffect } from 'react';
import { Platform } from 'react-native';
import 'react-native-reanimated';

export default function RootLayout() {
  useEffect(() => {
    const setNavigationBarStyle = async () => {
      if (Platform.OS === 'android') {
        await NavigationBar.setBackgroundColorAsync(COLORS.Secondary);

        await NavigationBar.setButtonStyleAsync('dark');
      }
    };

    setNavigationBarStyle();
  }, []);

  return (
    <Fragment>
      <Root_Layout_Wrapper>
        <Root_Screens_Navigation />
      </Root_Layout_Wrapper>
    </Fragment>
  );
}
