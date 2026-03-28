import dashboard_bills_beneficary_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_list_model';
import dashboard_bills_beneficary_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_model';
import dashboard_bills_power_model from '@/api/models/dashboard_model/dashboard_bills_model/dashobard_bill_power_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Beneficiary_Modal from '@/components/modals/Beneficiary_Modal';
import Custom_Bills_Selection_Modal from '@/components/modals/Custom_Bills_Selection_Modal';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { Power_Loader_Icons } from '@/components/ui/Power_Icon_Loader';
import { COLORS } from '@/constants/Colors';
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment, useCallback } from 'react';

const Bill_Power_View_Modal = ({ children }: children_Props) => {
  const { beneficiary_refetch } = dashboard_bills_beneficary_list_model(
    'bill',
    'electricity-bill',
  );

  const {
    benficiaryRemoveRef,
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    powerModalRef,
    power_list,
    set_selected_power,
    handle_add_beneficiary,
    selected_power,
    benficiaryRef,
    power_number,
    beneficiary_checker,
    handle_route,
    beneficiary_adding,
    remove_beneficiary,
    loaderMessage,
  } = dashboard_bills_power_model(beneficiary_refetch);

  const { bills_beneficiary } = dashboard_bills_beneficary_model();

  const { handle_add_payout } =
    dashboard_bills_beneficary_remove_model(beneficiary_refetch);

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={loaderMessage || 'getting power list...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Custom_Bills_Selection_Modal
        ref={powerModalRef}
        title={'Select Provider'}
        data={power_list}
        ComponentStyle={'70%'}
        billsType="power"
        HandleItems={useCallback(async (details) => {
          set_selected_power({ ...details });
          powerModalRef.current?.close();
        }, [])}
      />

      <Beneficiary_Modal
        benficiaryRef={benficiaryRef}
        icon={
          <Power_Loader_Icons
            intialValue={selected_power?.image_state}
            flagIcon={set_amount_styles.topBankIconStyle}
          />
        }
        accountName={bills_beneficiary?.customerName}
        accountDetails={`${bills_beneficiary?.address} - ${power_number}`}
        toggleEnabled={beneficiary_checker}
        loader={beneficiary_adding}
        onToggleChange={handle_add_beneficiary}
        onCancel={() => benficiaryRef?.current?.close()}
        onConfirm={handle_route}
      />

      <Delete_Reusable_Modal
        ref={benficiaryRemoveRef}
        onPress={() => {
          benficiaryRemoveRef?.current?.close();
          handle_add_payout({ _id: remove_beneficiary?._id });
        }}
        closeDeleteModal={() => {
          benficiaryRemoveRef?.current?.close();
        }}
        color={COLORS.Primary}
        title={'Delete Beneficiary'}
        sub_title={`Are you sure you want to remove \n ${'groupName'} from your beneficiaries list?`}
      />
    </Fragment>
  );
};

export default Bill_Power_View_Modal;
