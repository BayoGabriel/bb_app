import pos_transactions_model from '@/api/models/dashboard_model/transactions_model/pos_transactions_model';
import transactions_model from '@/api/models/dashboard_model/transactions_model/transactions_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Custom_Bills_Selection_Modal from '@/components/modals/Custom_Bills_Selection_Modal';
import {
  categories_data,
  pos_payment_method_data,
  pos_status_data,
  status_data,
} from '@/constants/data/dashboard_data/dashboard_data';
import { children_Props } from '@/types/general_types/general_type';
import { Fragment, useCallback } from 'react';

const Transactions_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    categories_ref,
    status_ref,
    set_selected_category,
    set_selected_status,
  } = transactions_model();

  const {
    pos_status_ref,
    pos_payment_method_ref,
    set_selected_pos_status,
    set_selected_pos_method,
  } = pos_transactions_model();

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

      <Custom_Bills_Selection_Modal
        ref={categories_ref}
        image={true}
        title={'Select Category'}
        data={categories_data}
        ComponentStyle={'48%'}
        HandleItems={useCallback((details) => {
          set_selected_category({ ...details });

          categories_ref.current?.close();
        }, [])}
      />

      <Custom_Bills_Selection_Modal
        ref={status_ref}
        image={true}
        title={'Select Status'}
        data={status_data}
        ComponentStyle={'48%'}
        HandleItems={useCallback((details) => {
          // console.log(details, 'details___details');
          set_selected_status({ ...details });

          status_ref.current?.close();
        }, [])}
      />

      <Custom_Bills_Selection_Modal
        ref={pos_status_ref}
        image={true}
        title={'Select Pos Status'}
        data={pos_status_data}
        ComponentStyle={'48%'}
        HandleItems={useCallback((details) => {
          set_selected_pos_status({ ...details });

          pos_status_ref.current?.close();
        }, [])}
      />

      <Custom_Bills_Selection_Modal
        ref={pos_payment_method_ref}
        image={true}
        title={'Select Payment Method'}
        data={pos_payment_method_data}
        ComponentStyle={'48%'}
        HandleItems={useCallback((details) => {
          set_selected_pos_method({ ...details });

          pos_payment_method_ref.current?.close();
        }, [])}
      />
    </Fragment>
  );
};

export default Transactions_Modal;
