import { children_Props } from '@/types/general_types/general_type';
import { Fragment } from 'react';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import verify_payment_model from '@/api/models/dashboard_model/collect_payment_model/verify_payment_model';

const Verify_Payment_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } = verify_payment_model();
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={"Verifying PIN..."}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

    </Fragment>
  );
};

export default Verify_Payment_Modal;
