import Success_Wrapper from '@/layouts/Success_Wrapper';
import { useRouter } from 'expo-router';

export default function In_App_Forgot_Password_Success_Screen() {
  const router = useRouter();

  const handleButtonPress = () => {
    router.dismissAll();
    router.replace('/dashboard/tab_screen');
  };

  return (
    <>
      <Success_Wrapper
        title={'PIN Reset Complete'}
        subTitle={'Congratulations! Your PIN has been successfully reset'}
        handleButtonPress={handleButtonPress}
      />
    </>
  );
}
