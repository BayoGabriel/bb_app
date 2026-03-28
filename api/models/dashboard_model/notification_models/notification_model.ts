import { use_notifications_query } from '@/api/services/dashboard_services/profile_services/messages_services/notification_mutation';
import { app_screen_context_data } from '@/contexts/context';
import { use_Notification_Context_Modal_Handler } from '@/contexts/dashboard_context/notification_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';
import clear_notification_model from './clear_notification_model';

const notification_model = (type: string) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    loaderState,
    setLoaderState,
    loaderMessage,
    setLoaderMessage,
    loaderDataState,
    setLoaderDataState,
  } = use_Global_State_Modal_Handler();

  const { handle_update_notification } = clear_notification_model();

  const {
    setCardError,
    cardError,
    openLoader,
    setOpenLoader,
    page,
    set_page,
    limit,
    set_limit,

    limit_loader,

    refList,

    viewTransaction,
    setViewTransaction,

    refresh,
    setRefresh,

    loadmore,
    setLoadMore,

    notification_list,
    set_notification_list,
  } = use_Notification_Context_Modal_Handler();

  const { companyID } = app_screen_context_data();

  const { isLoading, refetch } = use_notifications_query(
    setStatus,
    loaderRef,
    errorModalRef,
    { companyID, type, page, limit },
    setRefresh,
    setLoadMore,
    setLoaderDataState,
    set_notification_list
  );

  const handle_clear_notification = (id: string) => {
    setLoaderState(true);

    const payload = {
      _id: id,
      type: 'single',
      companyID,
      payload: { companyID, type, page, limit, setLoaderState },
    };

    handle_update_notification(payload);
  };

  const RefereshPullTransactionHistory = () => {
    if (refresh) return;

    set_page(0);
    setLoadMore(false);
    setRefresh(true);
    refetch();
  };

  const LoadMoreTransactions = async () => {
    if (notification_list?.length >= limit) {
      if (!loadmore) {
        setLoadMore(true);

        await set_limit((prev: any) => prev + limit_loader);

        setTimeout(() => {
          refetch();
        }, 200);
      }
    }
  };

  const handle_read_item = (item: any) => {
    if (loaderState) return;

    const itemId = item?._id;
    const isUnread = Boolean(item?.unRead);

    if (loaderMessage && loaderMessage !== itemId) {
      if (isUnread) {
        handle_clear_notification(itemId);
      }

      setLoaderMessage(itemId);
      return;
    }

    if (!loaderMessage) {
      if (isUnread) {
        handle_clear_notification(itemId);
      }

      setLoaderMessage(itemId);
      return;
    }

    setLoaderMessage('');
  };

  const sliceText = (text: string) => {
    const data = `${text?.slice(0, 55)}${text.length > 55 ? '...' : ''}`;

    return data;
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      notifications: notification_list ?? [],
      notification_isLoading: loaderDataState,
      refetch,
      cardError,
      setCardError,
      openLoader,
      setOpenLoader,
      handle_clear_notification,
      loaderState,
      loaderMessage,
      setLoaderMessage,
      RefereshPullTransactionHistory,
      refList,

      viewTransaction,
      setViewTransaction,

      refresh,
      setRefresh,

      loadmore,
      setLoadMore,

      sliceText,

      LoadMoreTransactions,

      handle_read_item,
    }),
    [
      status,
      isLoading,
      cardError,
      openLoader,
      loaderState,
      loaderMessage,
      viewTransaction,
      refresh,
      loadmore,
      page,
      limit,

      loaderDataState,
    ]
  );
};

export default notification_model;
