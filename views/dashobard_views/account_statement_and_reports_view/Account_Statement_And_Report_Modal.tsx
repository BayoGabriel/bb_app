import account_statement_model from '@/api/models/dashboard_model/account_statement_and_reports_models/account_statement_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Account_Statement_Modal from '@/components/modals/Account_Statement_Modal';
import Account_Statement_Success_Modal from '@/components/modals/Account_Statement_Success_Modal';
import { get_account_statement_data } from '@/constants/data/shared_data/get_account_statement_data';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Account_Statement_And_Report_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    successVisible,
    setSuccessVisible,
    visible,
    setVisible,
    content,
    setContent,
    modalRef,
  } = account_statement_model();
  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Generating Account Statement...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Account_Statement_Success_Modal
        visible={successVisible}
        onClose={() => setSuccessVisible(false)}
      />

      <Account_Statement_Modal
        modalArray={get_account_statement_data}
        title="Generate Account Statement"
        visible={visible}
        setVisible={setVisible}
        setContent={setContent}
        modalRef={modalRef}
      />
    </Fragment>
  );
};

export default Account_Statement_And_Report_Modal;
