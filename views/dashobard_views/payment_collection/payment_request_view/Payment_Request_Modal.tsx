import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';
import User_Success_Modal_Main from '@/components/modals/User_Success_Modal_Main';
import { router } from 'expo-router';
import payment_request_model from '@/api/models/dashboard_model/collect_payment_model/payment_request_model';

const 
Payment_Request_Modal = ({ children }: children_Props) => {


  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    amount,
    success_modal_ref
  } = payment_request_model();

  
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Payment in progress...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <User_Success_Modal_Main
        ref={success_modal_ref}
        onPress={() => {
          success_modal_ref?.current?.close();
          router.push('/dashboard');
        }}
        amount={amount}
       />
    </Fragment>
  );
};

export default Payment_Request_Modal;
