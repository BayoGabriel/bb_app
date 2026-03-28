import { COLORS } from '@/constants/Colors';
import { queryClient } from '@/lib/queryClient';
import { children_Props } from '@/types/general_types/general_type';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Fragment } from 'react';
import { KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { RootSiblingParent } from 'react-native-root-siblings';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Root_Layout_Wrapper = ({ children }: children_Props) => {
  // const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    InterBold: require('../assets/fonts/InterBold.ttf'),
    Medium: require('../assets/fonts/InterMedium.ttf'),
    Regular: require('../assets/fonts/InterRegular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <Fragment>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <RootSiblingParent>
            <QueryClientProvider client={queryClient}>
              {/* <ThemeProvider
                value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
              > */}
              {/* <StatusBar barStyle={'light-content'} /> */}

              <SafeAreaProvider>
                <StatusBar barStyle="dark-content" translucent={false} />
                <SafeAreaView
                  style={{
                    backgroundColor: COLORS.white,
                    // color: COLORS.black,
                  }}
                  edges={['top']}
                />
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={{ flex: 1 }}
                  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : -45} // adjust if header overlaps
                >
                  {children}
                </KeyboardAvoidingView>
                {/* </KeyboardAvoidingView> */}
                <SafeAreaView
                  style={{
                    backgroundColor: COLORS.Secondary,
                    // color: COLORS.black,
                  }}
                  edges={['bottom']}
                />
              </SafeAreaProvider>
              {/* </ThemeProvider> */}
            </QueryClientProvider>
          </RootSiblingParent>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </Fragment>
  );
};

export default Root_Layout_Wrapper;
