import transactions_details_model from '@/api/models/dashboard_model/transactions_model/transaction_details_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Custom_Selction_Modal from '@/components/modals/Custom_Selection_Modal';
import Refund_Modal from '@/components/modals/Refund_Modal';
import { TRANSACTION_SHARE_PART } from '@/constants/data/dashboard_data/overview_data';
import { share_view_as_PDF } from '@/helper_functions/general_helper_function/share_receipt_helper_function';
import { share_image_data } from '@/helper_functions/general_helper_function/share_receipt_image_helper_function';
import { children_Props } from '@/types/general_types/general_type';
import { Fragment } from 'react';

const Transaction_Details_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    refundModal,
    closeRefundModal,
    on_refund,
    photoModalRef,
    set_send_receipt,
    viewRef,
  } = transactions_details_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Processing refund…'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Refund_Modal
        ref={refundModal}
        title="Cancel Payment?"
        description="Are you sure you want to cancel this transaction? Your temporary account will be deactivated and this payment request will expire."
        closeDeleteModal={closeRefundModal}
        onPress={on_refund}
      />

      <Custom_Selction_Modal
        onPress={() => {}}
        ref={photoModalRef}
        title="Share Receipt"
        data={TRANSACTION_SHARE_PART}
        image={false}
        function_icon={false}
        ComponentStyle={'22%'}
        onDismiss={() => set_send_receipt(false)}
        HandleItems={(details) => {
          setTimeout(async () => {
            if (details?.title?.toLowerCase() === 'pdf') {
              share_view_as_PDF(viewRef, {
                fileName: 'Boldswitch_Invoice.pdf',
              });
            } else {
              share_image_data(viewRef);
            }
          }, 100);

          photoModalRef.current?.close();

          // set_send_receipt(false);
        }}
      />
    </Fragment>
  );
};

export default Transaction_Details_Modal;
