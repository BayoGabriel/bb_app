import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import dashboard_bills_beneficary_remove_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_remove_model';
import send_to_bold_model from '@/api/models/dashboard_model/send_money_model/send_to_bold_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Beneficiary_Modal from '@/components/modals/Beneficiary_Modal';
import Contact_List_General_Modal from '@/components/modals/Contact_List_General_Modal';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { Verify_Bold_Icon } from '@/components/widget/Verify_Bold_Icon';
import { COLORS } from '@/constants/Colors';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Send_To_Bold_View_Modal = ({ children }: children_Props) => {
  const { beneficiary_refetch } = dashboard_beneficary_list_model('bold', '');

  const { contacts, isLoading } = useContacts();

  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    contactModalRef,
    benficiaryRef,
    selectContactFromContactList,
    transfer_resolvered_beneficiary,
    accountNum,
    beneficiary_checker,
    handle_router_to_transfer,
    adding_beneficiary,
    beneficiary_adding,
    benficiaryRemoveRef,
    remove_beneficiary,
    loaderDataState,
  } = send_to_bold_model(beneficiary_refetch);

  const { handle_add_payout } =
    dashboard_bills_beneficary_remove_model(beneficiary_refetch);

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

      <Contact_List_General_Modal
        contactModalRef={contactModalRef}
        contacts={contacts}
        collectUserDetails={selectContactFromContactList}
        isLoading={isLoading}
      />

      <Beneficiary_Modal
        benficiaryRef={benficiaryRef}
        icon={
          <Verify_Bold_Icon
            image={transfer_resolvered_beneficiary?.profileImageExt}
            styles={send_money_style.ImageStyleAdv}
          />
        }
        accountName={`${transfer_resolvered_beneficiary?.accountName?.slice(
          0,
          26
        )}${
          transfer_resolvered_beneficiary?.accountName?.length > 26 ? '...' : ''
        }`}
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

export default Send_To_Bold_View_Modal;
