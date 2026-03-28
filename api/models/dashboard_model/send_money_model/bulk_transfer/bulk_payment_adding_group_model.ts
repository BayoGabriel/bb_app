import { bulk_payment_adding_group_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_adding_group_services';
import { bulk_payment_delete_account_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_delete_account_services';
import { bulk_payment_delete_group_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_delete_group_services';
import { bulk_payment_getting_group_serivces_query } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_getting_group_services';
import { bulk_payment_update_account_services } from '@/api/services/dashboard_services/bulk_transfer_services/bulk_payment_update_account_services';
import { app_screen_context_data } from '@/contexts/context';
import { use_Bulk_Transfer_Context_Modal_Handler } from '@/contexts/dashboard_context/bulk_transfer_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import {
  bulk_adding_group_props,
  bulk_delete_group_props,
} from '@/types/dashboard_types/bank_type';
import { useMemo } from 'react';
import { Keyboard } from 'react-native';

export const bulk_payment_adding_group_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const {
    addGroupRef,
    set_group_input_data,
    closeDeleteModal,
    closeAccountDeleteModal,
    closeEditModal,
    get_group_id,
    set_get_group_id,
    group_account_list,
    set_group_account_list,
  } = use_Bulk_Transfer_Context_Modal_Handler();

  const { data, isLoading } = bulk_payment_getting_group_serivces_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    set_group_account_list,
    set_get_group_id,
    get_group_id,
  );

  const mutation = bulk_payment_adding_group_services(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  const delete_mutation = bulk_payment_delete_group_services(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  const account_delete_mutation = bulk_payment_delete_account_services(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  const account_update_mutation = bulk_payment_update_account_services(
    setStatus,
    loaderRef,
    errorModalRef,
  );

  const handle_adding_group = (data: bulk_adding_group_props) => {
    set_group_input_data({ name: '' });

    mutation.mutate(data);
  };

  const handle_inputed_data = (data: bulk_adding_group_props) => {
    Keyboard.dismiss();
    addGroupRef.current.close();

    setTimeout(() => {
      loaderRef.current.expand();

      handle_adding_group({ ...data, companyID });
    }, 20);
  };

  const handle_delete_group = (data: bulk_delete_group_props) => {
    set_group_input_data({ name: '' });

    delete_mutation.mutate(data);
  };

  const handle_delete_data = (data: bulk_delete_group_props) => {
    closeDeleteModal();

    setTimeout(() => {
      loaderRef.current.expand();

      handle_delete_group({ ...data });
    }, 20);
  };

  const handle_delete_account = (data: bulk_delete_group_props) => {
    set_group_input_data({ name: '' });

    account_delete_mutation.mutate(data);
  };

  const handle_account_delete_data = (data: bulk_delete_group_props) => {
    closeAccountDeleteModal();

    setTimeout(() => {
      loaderRef.current.expand();

      handle_delete_account({ ...data });
    }, 20);
  };

  const handle_update_account = (data: bulk_delete_group_props) => {
    set_group_input_data({ name: '' });

    account_update_mutation.mutate(data);
  };

  const handle_account_update_data = (data: bulk_delete_group_props) => {
    closeEditModal();

    setTimeout(() => {
      loaderRef.current.expand();

      handle_update_account({ ...data });
    }, 20);
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      handle_inputed_data,
      handle_delete_data,
      handle_account_delete_data,
      handle_account_update_data,
      group_data: data,
      group_loader: isLoading,
      group_account_list,
      get_group_id,
    }),
    [status.title, data, isLoading, group_account_list, get_group_id],
  );
};
