import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const Notification_Context = createContext<any>(null);

export const Notification_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const refList: any = useRef(null);

  const [cardError, setCardError] = useState({
    status: '',
    title: '',
    error: false,
  });
  const [openLoader, setOpenLoader] = useState(false);

  const [page, set_page] = useState<any>(0);

  const [limit, set_limit] = useState<any>(10);

  const [limit_loader, set_limit_loader] = useState<any>(10);

  const [viewTransaction, setViewTransaction] = useState('');

  const [refresh, setRefresh] = useState(false);

  const [loadmore, setLoadMore] = useState(false);

  const [noMoreData, setNoMoreData] = useState(false);

  const [notification_list, set_notification_list] = useState([]);

  return (
    <Notification_Context.Provider
      value={{
        cardError,
        setCardError,
        openLoader,
        setOpenLoader,

        page,
        set_page,
        limit,
        set_limit,

        limit_loader,
        set_limit_loader,

        refList,

        viewTransaction,
        setViewTransaction,

        refresh,
        setRefresh,

        loadmore,
        setLoadMore,

        notification_list,
        set_notification_list,
      }}
    >
      {children}
    </Notification_Context.Provider>
  );
};

export const use_Notification_Context_Modal_Handler = () => {
  const context = useContext(Notification_Context);
  if (!context)
    throw new Error(
      'use_Notification_Context_Modal_Handler must be used within Notification_Provider'
    );
  return context;
};
