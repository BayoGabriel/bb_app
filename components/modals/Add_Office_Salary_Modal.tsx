import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { add_member_main_type } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import Add_Office_Salary_Modal_Content from './Add_Office_Salary_Modal_Content';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Add_Office_Salary_Modal = ({
  officeSalaryRef,
  onDismiss,
  submitOfficeSalary,
  bulkTo,
  bank,
  handleOpenBankModal,
  bank_list_loader,
  handleChangeText,
  transfer_resolvered_beneficiary,
  resovled_account_number,
  amount,
  onChangeTextAmount,
  loader,
  handle_toggle,
  transfer_indicator,
  handle_transfer_indicator,
  on_open_contact_list,
}: add_member_main_type) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={officeSalaryRef}
        onDismiss={onDismiss}
        size={
          transfer_resolvered_beneficiary?.accountName && !bulkTo
            ? ['74%']
            : ['70%']
        }
        indicator_slide={'close'}
        modalStyle={{
          alignSelf: 'center',
          width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 15,
        }}
        enableDynamicSizing={false}
        enableOverDrag={true}
        enablePanDownToClose={true}
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={[
          amount_bills_review_modal_builder_styles.ComponentExpressStyle,
        ]}
      >
        <Add_Office_Salary_Modal_Content
          submitOfficeSalary={submitOfficeSalary}
          bulkTo={bulkTo}
          bank={bank}
          handleOpenBankModal={handleOpenBankModal}
          bank_list_loader={bank_list_loader}
          handleChangeText={handleChangeText}
          transfer_resolvered_beneficiary={transfer_resolvered_beneficiary}
          resovled_account_number={resovled_account_number}
          amount={amount}
          onChangeTextAmount={onChangeTextAmount}
          loader={loader}
          handle_toggle={handle_toggle}
          transfer_indicator={transfer_indicator}
          handle_transfer_indicator={handle_transfer_indicator}
          on_open_contact_list={on_open_contact_list}
        />
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Add_Office_Salary_Modal;
