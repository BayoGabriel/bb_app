import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { account_statement_and_reports_navigation_config } from '@/navigations/dashboard_navigations/account_statement_and_reports_navigation_config';

export function Account_Statement_And_Reports_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={account_statement_and_reports_navigation_config} />
  );
}
