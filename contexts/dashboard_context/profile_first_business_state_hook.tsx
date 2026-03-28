import BottomSheet from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';

// Create Context
const Profile_First_Business_State_Hook_Context = createContext<any>(null);

export const Profile_First_Business_State_Hook_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const businessTypeModalRef = useRef<BottomSheet>(null);
  const ownShareModalRef = useRef<BottomSheet>(null);
  const businessCategoryModalRef = useRef<BottomSheet>(null);
  const businessRegDateModalRef = useRef<BottomSheet>(null);
  const [updateBusinessType, setUpdateBusinessType] = useState('');
  const [updateBusinessOwnership, setUpdateBusinessOwnership] = useState('');
  const [updateBusinessCategory, setUpdateBusinessCategory] = useState('');
  const [updateBusinessRegDate, setUpdateBusinessRegDate] = useState('');

  const [owner_status_indicator, set_owner_status_indicator] = useState(false);

  return (
    <Profile_First_Business_State_Hook_Context.Provider
      value={{
        businessTypeModalRef,
        ownShareModalRef,
        businessCategoryModalRef,
        businessRegDateModalRef,
        setUpdateBusinessType,
        updateBusinessType,
        updateBusinessOwnership,
        setUpdateBusinessOwnership,
        updateBusinessCategory,
        setUpdateBusinessCategory,
        updateBusinessRegDate,
        setUpdateBusinessRegDate,
        owner_status_indicator,
        set_owner_status_indicator,
      }}
    >
      {children}
    </Profile_First_Business_State_Hook_Context.Provider>
  );
};

// Hook to access modal context
export const use_Profile_First_Business_State_Hook_Handler = () => {
  const context = useContext(Profile_First_Business_State_Hook_Context);
  if (!context) {
    throw new Error(
      'use_Profile_First_Business_State_Hook_Handler must be used within a Profile_First_Business_State_Hook_Provider'
    );
  }
  return context;
};
