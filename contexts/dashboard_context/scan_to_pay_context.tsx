import BottomSheet from '@gorhom/bottom-sheet';
import moment from 'moment';
import { createContext, ReactNode, useContext, useRef, useState } from 'react';
const Scan_To_Pay_Context = createContext<any>(null);

export const Scan_To_Pay_Provider = ({ children }: { children: ReactNode }) => {
  const paymentConfirmation = useRef<BottomSheet>(null);

  const now = moment();

  const expiryTimestamp = new Date();
  expiryTimestamp.setMinutes(expiryTimestamp.getMinutes() + 1);

  const [payment_state, set_payment_state] = useState({});

  const [time_management, set_time_management] = useState('');

  const [loaderPage, setLoaderPage] = useState(false);

  const [pause_time, set_pause_time] = useState(false);

  const [check_for_expired, set_check_for_expired] = useState(false);

  return (
    <Scan_To_Pay_Context.Provider
      value={{
        expiryTimestamp,
        payment_state,
        set_payment_state,
        time_management,
        set_time_management,
        now,
        loaderPage,
        setLoaderPage,
        paymentConfirmation,

        pause_time,
        set_pause_time,

        check_for_expired,
        set_check_for_expired,
      }}
    >
      {children}
    </Scan_To_Pay_Context.Provider>
  );
};

// Hook to access context
export const use_Scan_To_Pay_Context_Modal_Handler = () => {
  const context = useContext(Scan_To_Pay_Context);
  if (!context) {
    throw new Error(
      'use_Scan_To_Pay_Context_Modal_Handler must be used within a Scan_To_Pay_Provider',
    );
  }
  return context;
};
