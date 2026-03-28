import { createContext, ReactNode, useContext, useState } from 'react';

const Analytics_Context = createContext<any>(null);

export const Analytics_Provider = ({ children }: { children: ReactNode }) => {
  const [AnalyticsDataDisplay, setAnalyticsDataDisplay] = useState<
    'Overview' | 'Transactions'
  >('Overview');

  const [time_status, set_time_status] = useState('year');

  return (
    <Analytics_Context.Provider
      value={{
        AnalyticsDataDisplay,
        setAnalyticsDataDisplay,
        time_status,
        set_time_status,
      }}
    >
      {children}
    </Analytics_Context.Provider>
  );
};

// Hook to access modal context
export const use_Analytics_Context_Modal_Handler = () => {
  const context = useContext(Analytics_Context);
  if (!context) {
    throw new Error(
      'use_Analytics_Context_Modal_Handler must be used within a Analytics_Provider'
    );
  }
  return context;
};
