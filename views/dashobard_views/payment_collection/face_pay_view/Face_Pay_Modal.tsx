import face_pay_model from '@/api/models/dashboard_model/collect_payment_model/face_pay_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Beneficiary_Modal from '@/components/modals/Beneficiary_Modal';
import Face_Pay_And_Description_Modal from '@/components/modals/Face_Pay_And_Description_Modal';
import { Verify_Bold_Icon } from '@/components/widget/Verify_Bold_Icon';
import { account_extraction_datails } from '@/constants/data/dashboard_data/payment_status_content_data';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Face_Pay_View_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    benficiaryRef,
    beneficiary_details,
    handle_router_to_transfer,
    howItWorksModalRef,
  } = face_pay_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Fetching Beneficary...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Beneficiary_Modal
        benficiaryRef={benficiaryRef}
        icon={
          <Verify_Bold_Icon
            image={beneficiary_details?.profileImageExt}
            styles={send_money_style.ImageStyleAdv}
          />
        }
        accountName={`${`${beneficiary_details?.firstName} ${beneficiary_details?.lastName}`?.slice(
          0,
          26,
        )}${
          `${beneficiary_details?.firstName} ${beneficiary_details?.lastName}`
            ?.length > 26
            ? '...'
            : ''
        }`}
        accountDetails={`Account Number: ${beneficiary_details?.boldAccountNumber}`}
        toggleEnabled={true}
        loader={false}
        onToggleChange={() => {}}
        onCancel={() => benficiaryRef?.current?.close()}
        onConfirm={handle_router_to_transfer}
      />

      <Face_Pay_And_Description_Modal
        ref={howItWorksModalRef}
        extraction_details={account_extraction_datails}
      />
    </Fragment>
  );
};

export default Face_Pay_View_Modal;
