import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import send_to_other_banks_model from '@/api/models/dashboard_model/send_money_model/send_to_other_banks_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Beneficiary_Modal from '@/components/modals/Beneficiary_Modal';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader';
import { COLORS } from '@/constants/Colors';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';
import Bank_Modal from '../../../../components/modals/Bank_Modal';

const Send_To_Other_Banks_Modal = ({ children }: children_Props) => {
  const { beneficiary_refetch } = dashboard_beneficary_list_model(
    'transfer',
    ''
  );

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    bankModalRef,
    handle_select_bank,
    bank_list_data,
    bank,
    accountNum,
    beneficiary_checker,
    beneficiary_adding,
    adding_beneficiary,
    benficiaryRef,
    transfer_resolvered_beneficiary,
    handle_router_to_transfer,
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

      <Bank_Modal
        title="Select Bank"
        data={bank_list_data}
        onSelect={handle_select_bank}
        snap_point={'90%'}
        modalRef={bankModalRef}
      />

      <Beneficiary_Modal
        benficiaryRef={benficiaryRef}
        icon={
          <Bank_Loader_Icon
            intialValue={bank?.name}
            image={bank?.logoImage}
            flagIcon={send_money_style.ImageStyleAdv}
          />
        }
        accountName={transfer_resolvered_beneficiary?.accountName}
        accountDetails={`Account Number: ${accountNum}`}
        toggleEnabled={beneficiary_checker}
        loader={beneficiary_adding}
        onToggleChange={adding_beneficiary}
        onCancel={() => benficiaryRef?.current?.close()}
        onConfirm={handle_router_to_transfer}
      />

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

export default Send_To_Other_Banks_Modal;
