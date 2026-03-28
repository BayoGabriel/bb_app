import set_payment_model from '@/api/models/dashboard_model/collect_payment_model/set_payment_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Verify_Now_Modal from '@/components/modals/Verify_Now_Modal';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import { Fragment } from 'react';

const Set_Payment_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    verifyNowRef,
    set_verify,
  } = set_payment_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Generating Invoice...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Verify_Now_Modal
        ref={verifyNowRef}
        adjustHieght={'35%'}
        buttonTitle="Create Business Account"
        title="Business account required"
        message="You need to create a business account to perform transactions on Boldswitch Business."
        onPress={() => {
          set_verify(false);
          router.push('/dashboard/profile/profile_verification');
          verifyNowRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Set_Payment_Modal;
