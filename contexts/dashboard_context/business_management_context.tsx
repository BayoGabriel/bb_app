import BottomSheet from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const Business_Management_Context = createContext<any>(null);

export const Business_Management_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const photoModalRef = useRef<BottomSheet>(null);

  const [search_query, set_search_query] = useState('');

  const [search_users, set_search_users] = useState([]);

  const [select_company, set_select_company] = useState({});

  return (
    <Business_Management_Context.Provider
      value={{
        search_query,
        set_search_query,
        search_users,
        set_search_users,
        select_company,
        set_select_company,
        photoModalRef,
      }}
    >
      {children}
    </Business_Management_Context.Provider>
  );
};

// Hook to access modal context
export const use_Business_Management_Modal_Handler = () => {
  const context = useContext(Business_Management_Context);
  if (!context) {
    throw new Error(
      'use_Business_Management_Modal_Handler must be used within a Business_Management'
    );
  }
  return context;
};
