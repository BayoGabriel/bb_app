import { bulk_payment_adding_group_model } from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_adding_group_model';
import bulk_payment_group_model from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_group_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Add_Office_Salary_Modal from '@/components/modals/Add_Office_Salary_Modal';
import Add_Payment_Group_Modal from '@/components/modals/Add_Payment_Group_Modal';
import Bank_Modal from '@/components/modals/Bank_Modal';
import Contact_List_General_Modal from '@/components/modals/Contact_List_General_Modal';
import Delete_Modal from '@/components/modals/Delete_Modal';
import Edit_Payment_Group_Modal from '@/components/modals/Edit_Payment_Group_Modal';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import React, { Fragment, ReactNode } from 'react';
import { Keyboard } from 'react-native';

const Bulk_Payment_Group_Modal = ({ children }: { children: ReactNode }) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    officeSalaryRef,
    handleGroupName,
    addGroupRef,
    deleteModal,
    deleteAccoumtModal,
    editModalRef,
    handle_select_bank,
    bankModalRef,
    bank_list_data,
    group_input_data,
    closeDeleteModal,
    get_group_id,
    handle_add_group,
    bulkTo,
    bank,
    handleOpenBankModal,
    handleCloseBankModal,
    bank_list_loader,
    handleCloseAddGroup,
    isEditing,
    handle_office_salary,
    selectContactFromContactList,
    contactModalRef,
    handleChangeText,
    transfer_resolvered_beneficiary,
    resovled_account_number,
    amount,
    onChangeTextAmount,
    loaderState,
    handle_adding_account_to_group,
    group_account_list,
    handle_toggle,
    handle_delete_account,
    closeAccountDeleteModal,
    get_account_id,
    handle_select_account_for_edit,
    reset,

    transfer_indicator,
    handle_transfer_indicator,
  } = bulk_payment_group_model();

  const { contacts, isLoading, getContacts } = useContacts();

  const {
    handle_delete_data,
    handle_account_delete_data,
    handle_account_update_data,
  } = bulk_payment_adding_group_model();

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

      <Add_Payment_Group_Modal
        addPaymentRef={addGroupRef}
        onSubmit={handle_add_group}
        name={group_input_data.name}
        handleGroupName={handleGroupName}
        onDismiss={handleCloseAddGroup}
      />

      <Edit_Payment_Group_Modal
        ref={editModalRef}
        officeSalaryRef={handle_office_salary}
        data={group_account_list}
        title="Office Salary"
        openDeleteModal={handle_delete_account}
        isEditing={isEditing}
        get_account_id={get_account_id}
        on_update_account={() => {
          if (!amount) return;

          Keyboard.dismiss();
          handle_account_update_data({
            groupID: get_group_id?.id,
            accountID: get_account_id?.id,
            amount: Number(amount),
            callback: () => reset('first'),
          });
        }}
        handle_select_account_for_edit={handle_select_account_for_edit}
        onChangeTextAmount={onChangeTextAmount}
        edit_amount={amount}
      />

      <Delete_Modal
        ref={deleteModal}
        title="Delete Group"
        description="Are you sure  you want to remove this account from group?"
        closeDeleteModal={closeDeleteModal}
        onPress={() => handle_delete_data({ groupID: get_group_id?.id })}
      />

      <Delete_Modal
        ref={deleteAccoumtModal}
        title="Remove Account"
        description="Are you sure  you want to remove this account from group?"
        closeDeleteModal={closeAccountDeleteModal}
        onPress={() =>
          handle_account_delete_data({
            groupID: get_group_id?.id,
            accountID: get_account_id?.id,
          })
        }
      />

      <Add_Office_Salary_Modal
        officeSalaryRef={officeSalaryRef}
        submitOfficeSalary={handle_adding_account_to_group}
        bulkTo={bulkTo}
        bank={bank}
        bank_list_loader={bank_list_loader}
        handleOpenBankModal={handleOpenBankModal}
        onDismiss={handleCloseBankModal}
        handleChangeText={handleChangeText}
        transfer_resolvered_beneficiary={transfer_resolvered_beneficiary}
        resovled_account_number={resovled_account_number}
        amount={amount}
        onChangeTextAmount={onChangeTextAmount}
        loader={loaderState}
        handle_toggle={handle_toggle}
        transfer_indicator={transfer_indicator}
        handle_transfer_indicator={handle_transfer_indicator}
        on_open_contact_list={() => {
          getContacts();

          contactModalRef?.current?.expand();
        }}
      />

      <Bank_Modal
        title="Select Bank"
        data={bank_list_data}
        onSelect={handle_select_bank}
        snap_point={'90%'}
        modalRef={bankModalRef}
      />

      <Contact_List_General_Modal
        contactModalRef={contactModalRef}
        contacts={contacts}
        collectUserDetails={selectContactFromContactList}
        isLoading={isLoading}
      />
    </Fragment>
  );
};

export default Bulk_Payment_Group_Modal;
