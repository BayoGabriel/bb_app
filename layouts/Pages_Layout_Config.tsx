import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import * as NavigationBar from 'expo-navigation-bar';
import { Fragment, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// import { StatusBar } from 'react-native';

const Pages_Layout_Wrapper = ({ children }: children_Props) => {
  useEffect(() => {
    const handlbar = async () => {
      await NavigationBar.setVisibilityAsync('hidden');
      await NavigationBar.setBackgroundColorAsync('#351900');
      const color = await NavigationBar.getBackgroundColorAsync();
    };

    handlbar();
  }, []);

  return (
    <Fragment>
      {/* <StatusBar barStyle={'light-content'} /> */}

      {/* <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  > */}
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" translucent={false} />
        <SafeAreaView
          style={{
            backgroundColor: COLORS.white,
            // color: COLORS.black,
          }}
          edges={['top']}
        />
        {children}

        <SafeAreaView
          style={{
            backgroundColor: COLORS.Secondary,
            // color: COLORS.black,
          }}
          edges={['bottom']}
        />
      </SafeAreaProvider>
      {/* </KeyboardAvoidingView> */}
    </Fragment>
  );
};

export default Pages_Layout_Wrapper;
