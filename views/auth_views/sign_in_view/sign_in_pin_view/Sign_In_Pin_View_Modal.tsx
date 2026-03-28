import sign_in_auth_pin_model from '@/api/models/auth_model/sign_in_auth_model/sign_in_auth_pin_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';
import { StyleSheet } from 'react-native';

const Sign_In_Pin_View_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } =
    sign_in_auth_pin_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verifying Otp...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Sign_In_Pin_View_Modal;

const styles = StyleSheet.create({});
