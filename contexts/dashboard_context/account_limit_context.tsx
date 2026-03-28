import { account_tiers } from '@/types/dashboard_types/profile_dashboard_view_types';
import { createContext, ReactNode, useContext, useState } from 'react';
import { app_screen_context_data } from '../context';

const Account_Tier_Context = createContext<any>(null);

export const Account_Tier_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { account } = app_screen_context_data();
  const tiers: account_tiers[] = [0, 1, 2];

  const tierNumber = Number(account?.tier ?? 0);
  const [tier, setTier] = useState(tierNumber);

  const userTier: account_tiers = tierNumber as account_tiers;

  return (
    <Account_Tier_Context.Provider
      value={{ tier, tiers, setTier, userTier, tierNumber }}
    >
      {children}
    </Account_Tier_Context.Provider>
  );
};

// Hook to access modal context
export const use_Account_Tier_Context_Modal_Handler = () => {
  const context = useContext(Account_Tier_Context);
  if (!context) {
    throw new Error(
      'use_Account_Tier_Context_Modal_Handler must be used within a Account_Tier_Provider'
    );
  }
  return context;
};
