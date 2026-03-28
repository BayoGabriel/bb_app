import face_pay_pin_model from '@/api/models/dashboard_model/collect_payment_model/face_pay_pin_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Scan_And_Pay_Face_Pay_Pin_Modal = ({ children }: children_Props) => {
  const { status, setStatus, loaderRef, errorModalRef } = face_pay_pin_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Verifying PIN...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>
    </Fragment>
  );
};

export default Scan_And_Pay_Face_Pay_Pin_Modal;
