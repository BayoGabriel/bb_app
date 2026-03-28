import transfer_payment_collection_model from '@/api/models/dashboard_model/collect_payment_model/transfer_payment_collection_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Bank_Transfer_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    paymentConfirmation,
    handle_confirm_payment,
  } = transfer_payment_collection_model();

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

      <Delete_Reusable_Modal
        ref={paymentConfirmation}
        onPress={handle_confirm_payment}
        closeDeleteModal={() => paymentConfirmation?.current?.close()}
        color={COLORS.Primary}
        title={'Confirm Payment?'}
        sub_title={`Are you sure you’ve received this payment? Please confirm to proceed.`}
      />
    </Fragment>
  );
};

export default Bank_Transfer_Modal;
