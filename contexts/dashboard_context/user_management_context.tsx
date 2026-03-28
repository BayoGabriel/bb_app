import BottomSheet from '@gorhom/bottom-sheet';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';

const User_Management_Context = createContext<any>(null);

export const User_Management_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const successModalRef = useRef<BottomSheet>(null);

  const [search_query_user, set_search_query_user] = useState('');

  const [search_company_user, set_search_company_user] = useState([]);

  const [select_company_user, set_select_company_user] = useState({});

  const [selected_uploaded_data, set_selected_uploaded_data] = useState({});

  const [selected, setSelected] = useState('employee');

  const manageUserRef = useRef<BottomSheet>(null);
  const blockUserRef = useRef<BottomSheet>(null);
  const changeRoleRef = useRef<BottomSheet>(null);

  const handleOpenManageUserModal = () => manageUserRef.current?.expand();
  const handleCloseManageUserModal = () => manageUserRef.current?.close();

  const handleOpenChangeRoleModal = () => changeRoleRef.current?.expand();
  const handleCloseChangeRoleModal = () => changeRoleRef.current?.close();

  const handleOpenBlockUserModal = () => blockUserRef.current?.expand();
  const handleCloseBlocksUserModal = () => blockUserRef.current?.close();

  return (
    <User_Management_Context.Provider
      value={{
        selected,
        setSelected,
        successModalRef,
        handleCloseManageUserModal,
        handleOpenManageUserModal,
        manageUserRef,
        handleCloseBlocksUserModal,
        handleOpenBlockUserModal,
        changeRoleRef,
        handleCloseChangeRoleModal,
        handleOpenChangeRoleModal,
        blockUserRef,

        search_query_user,
        set_search_query_user,
        search_company_user,
        set_search_company_user,
        select_company_user,
        set_select_company_user,

        selected_uploaded_data,
        set_selected_uploaded_data,
      }}
    >
      {children}
    </User_Management_Context.Provider>
  );
};

// Hook to access modal context
export const use_User_Management_Modal_Handler = () => {
  const context = useContext(User_Management_Context);
  if (!context) {
    throw new Error(
      'use_User_Management_Modal_Handler must be used within a User_Management'
    );
  }
  return context;
};
