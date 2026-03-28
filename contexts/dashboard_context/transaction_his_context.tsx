import BottomSheet from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const transactions_his_context = createContext<any>(null);

export const Transactions_His_Context_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const categories_ref = useRef<BottomSheet>(null);

  const status_ref = useRef<BottomSheet>(null);

  const pos_status_ref = useRef<BottomSheet>(null);

  const pos_payment_method_ref = useRef<BottomSheet>(null);

  const refList: any = useRef(null);

  const [page, set_page] = useState<any>(0);

  const [limit, set_limit] = useState<any>(10);

  const [page_limit, _] = useState(10);

  const [pos_limit, set_pos_limit] = useState(10);

  const [selected_category, set_selected_category] = useState<any>({
    name: '',
  });

  const [selected_status, set_selected_status] = useState<any>({ name: '' });

  const [selected_pos_status, set_selected_pos_status] = useState<any>({
    name: '',
  });

  const [selected_pos_method, set_selected_pos_method] = useState<any>({
    name: '',
  });

  const [loadmore, setLoadMore] = useState(false);

  const [pos_load_more, set_pos_load_more] = useState(false);

  const [refresh, setRefresh] = useState(false);

  const [noMoreData, setNOMoreData] = useState(false);

  const [first_time, set_first_time] = useState(false);

  const [loading_transaction, set_loading_transaction] = useState(false);

  const [transactions_list, set_transactions_list] = useState([]);

  const [pos_transactions_list, set_pos_transactions_list] = useState([]);

  const [history_indicator, set_history_indicator] = useState('transaction');

  return (
    <transactions_his_context.Provider
      value={{
        page,
        set_page,
        limit,
        set_limit,
        pos_limit,
        set_pos_limit,
        selected_category,
        set_selected_category,
        selected_status,
        set_selected_status,
        categories_ref,
        status_ref,
        refList,
        loadmore,
        setLoadMore,
        refresh,
        setRefresh,
        noMoreData,
        setNOMoreData,
        first_time,
        set_first_time,
        page_limit,
        loading_transaction,
        set_loading_transaction,

        transactions_list,
        set_transactions_list,
        history_indicator,
        set_history_indicator,

        pos_transactions_list,
        set_pos_transactions_list,

        pos_status_ref,
        pos_payment_method_ref,

        selected_pos_status,
        set_selected_pos_status,
        selected_pos_method,
        set_selected_pos_method,

        pos_load_more,
        set_pos_load_more,
      }}
    >
      {children}
    </transactions_his_context.Provider>
  );
};

// Hook to access modal context
export const use_Transactions_His_Context_Modal_Handler = () => {
  const context = useContext(transactions_his_context);
  if (!context) {
    throw new Error(
      'use_Transactions_His_Context_Modal_Handler must be used within a Transactions_His_Context_Provider',
    );
  }
  return context;
};
