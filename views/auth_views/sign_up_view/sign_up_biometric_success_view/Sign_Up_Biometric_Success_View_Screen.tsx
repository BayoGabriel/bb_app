import Success_Wrapper from '@/layouts/Success_Wrapper';
import { useRouter } from 'expo-router';
import React, { Fragment } from 'react';
import { StyleSheet } from 'react-native';

const Sign_Up_Biometric_Success_View_Screen = () => {
  const router = useRouter();

  const handleButtonPress = () => {
    router.dismissAll();
    router.replace('/auth/sign_in');
  };

  return (
    <Fragment>
      <Success_Wrapper
        title={'Account Created'}
        subTitle={'Congrats! Your Boldswitch Account has been created'}
        handleButtonPress={handleButtonPress}
      />
    </Fragment>
  );
};

export default Sign_Up_Biometric_Success_View_Screen;

const styles = StyleSheet.create({});
