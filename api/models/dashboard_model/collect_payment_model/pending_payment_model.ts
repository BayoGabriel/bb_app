import { use_get_pending_payment_query } from '@/api/services/dashboard_services/collect_services/get_pending_payment';
import { app_screen_context_data } from '@/contexts/context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { router, useFocusEffect } from 'expo-router';
import moment from 'moment';
import { useCallback, useMemo } from 'react';

const pending_payment_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { companyID, default_company } = app_screen_context_data();

  const { data, isLoading, refetch } = use_get_pending_payment_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
  );

  // // 🔥 Refetch every time user returns to this screen
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [companyID]),
  );

  const on_route_to_details = async (data: any) => {
    const expiresAt = moment(data?.expires_at);
    const now = moment();

    if (now.isAfter(expiresAt)) {
      await setStatus({
        error: true,
        title: 'Error processing request',
        description: 'this payment process is expired',
      });

      errorModalRef.current?.expand();

      refetch();
    } else {
      router.push({
        pathname: '/dashboard/payment_collection/Scan_And_Pay',
        params: { payment_data: JSON.stringify(data) },
      });
    }
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      pending_payment_loader: isLoading,
      pending_payment_data: data,
      on_route_to_details,
      default_company,
    }),
    [status, setStatus, loaderRef, errorModalRef, data, isLoading],
  );
};

export default pending_payment_model;
