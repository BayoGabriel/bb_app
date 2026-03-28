import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import send_to_other_banks_model from '@/api/models/dashboard_model/send_money_model/send_to_other_banks_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';
import User_Success_Modal_Main from '@/components/modals/User_Success_Modal_Main';
import { router } from 'expo-router';

const Request_Payment_Modal = ({ children }: children_Props) => {
  const { beneficiary_refetch } = dashboard_beneficary_list_model(
    'transfer',
    ''
  );

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    benficiaryRemoveRef,
    remove_beneficiary,
    loaderMessage,
  } = send_to_other_banks_model(beneficiary_refetch);

  const { handle_add_payout } =
    dashboard_bills_beneficary_remove_model(beneficiary_refetch);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={loaderMessage || 'Fetching account details...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <User_Success_Modal_Main
        ref={benficiaryRemoveRef}
        onPress={() => {
          benficiaryRemoveRef?.current?.close();
          router.push('/dashboard');
        }}
        amount={remove_beneficiary?.amount}
       />
    </Fragment>
  );
};

export default Request_Payment_Modal;
