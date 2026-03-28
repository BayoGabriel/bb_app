import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { dashboard_beneficiary_navigation_config } from '@/navigations/dashboard_navigations/beneficiary_navigation';

export function Dashboard_Beneficiary_Screens_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_beneficiary_navigation_config}
    />
  );
}
