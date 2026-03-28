import {
  app_screen_context_data,
  app_screen_extra_context_data,
} from '@/contexts/context';
import { useMemo } from 'react';

const scan_to_pay_success_model = () => {
  const { params } = app_screen_extra_context_data();

  const { companyID, default_company: defaultCompany } =
    app_screen_context_data();

  return useMemo(
    () => ({
      params,
      companyID,
      defaultCompany,
    }),
    [companyID],
  );
};

export default scan_to_pay_success_model;
