import { app_screen_context_data } from '@/contexts/context';
import { useMemo } from 'react';

const owner_model = () => {
  const { userData, default_company, account } = app_screen_context_data();

  return useMemo(
    () => ({
      userData,
      default_company,
      account,
    }),
    []
  );
};

export default owner_model;
