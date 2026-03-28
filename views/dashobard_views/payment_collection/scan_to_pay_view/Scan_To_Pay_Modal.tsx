import scan_to_pay_model from '@/api/models/dashboard_model/collect_payment_model/scan_to_pay_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Scan_To_Pay_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } = scan_to_pay_model();
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Scan_To_Pay_Modal;
