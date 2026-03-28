import { get_expiry_time_for_a_min } from '@/utils/suggested_time';
import BottomSheet from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';
import { useTimer } from 'react-timer-hook';

// Create Context
const Auth_Set_Voice_Context = createContext<any>(null);

export const Auth_Set_Voice_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { seconds, minutes, restart, isRunning } = useTimer({
    expiryTimestamp: get_expiry_time_for_a_min(),
    autoStart: true,
  });

  const voiceModalRef = useRef<BottomSheet>(null);

  const [otp_ref, set_otp_ref] = useState('');

  const [voice_call, set_voice_call] = useState(0);

  return (
    <Auth_Set_Voice_Context.Provider
      value={{
        voiceModalRef,
        otp_ref,
        set_otp_ref,
        seconds,
        minutes,
        restart,
        isRunning,
        voice_call,
        set_voice_call,
      }}
    >
      {children}
    </Auth_Set_Voice_Context.Provider>
  );
};

// Hook to access modal context
export const use_Auth_Set_Voice_Modal_Handler = () => {
  const context = useContext(Auth_Set_Voice_Context);
  if (!context) {
    throw new Error(
      'use_Auth_Set_Voice_Modal_Handler must be used within a Auth_Set_Voice_Provider',
    );
  }
  return context;
};
