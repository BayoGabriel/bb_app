import beneficiary_model from '@/api/models/dashboard_model/beneficiary_model';
import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Dashboard_Beneficiary_View_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    benficiaryRemoveRef,
    beneficiary,
    remove_beneficiary,
  } = beneficiary_model();

  const { beneficiary_refetch } = dashboard_beneficary_list_model(
    beneficiary,
    '',
  );

  const { handle_add_payout } =
    dashboard_bills_beneficary_remove_model(beneficiary_refetch);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Delete_Reusable_Modal
        ref={benficiaryRemoveRef}
        onPress={() => {
          benficiaryRemoveRef?.current?.close();
          handle_add_payout({ _id: remove_beneficiary?._id });
        }}
        closeDeleteModal={() => benficiaryRemoveRef?.current?.close()}
        color={COLORS.Primary}
        title={'Delete Beneficiary'}
        sub_title={`Are you sure you want to remove \n ${'groupName'} from your beneficiaries list?`}
      />
    </Fragment>
  );
};

export default Dashboard_Beneficiary_View_Modal;
