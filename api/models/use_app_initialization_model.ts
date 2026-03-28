import CONSTANT from '@/constants/contants';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';

const use_app_initialization = () => {
  const [appIsReady, setAppIsReady] = useState(false);

  const { width, height } = useWindowDimensions();

  const { getItem, clearItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE
  );

  const router = useRouter();

  useEffect(() => {
    // clearItem();

    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    handleRedirect();
  }, [appIsReady]);

  const handleRedirect = async () => {
    const storedItem = await getItem();

    if (!appIsReady) {
      handleVideoEndEnd();
      return;
    }

    if (!storedItem || storedItem.indicator === '') {
      router.replace('/on_boarding');
      return;
    }

    const routeMap: Record<string, string> = {
      signup: '/auth/sign_up',
      login: '/auth/sign_in',
      dashboard: '/dashboard',
    };

    const route: any = routeMap[storedItem.indicator];

    if (route) {
      setTimeout(() => {
        router.replace(route);
      }, 100);
    }

    handleVideoEndEnd();
  };

  const handleVideoEndEnd = () => {
    setTimeout(() => {
      setAppIsReady(true);
    }, 2000);
  };

  return {
    appIsReady,
    setAppIsReady,
    width,
    height,
    getItem,
    clearItem,
    handleRedirect,
  };
};

export default use_app_initialization;
