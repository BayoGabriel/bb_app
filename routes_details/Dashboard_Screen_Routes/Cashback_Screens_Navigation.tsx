import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { cashback_navigation_config } from '@/navigations/dashboard_navigations/cashback_navigation_config';

export function Cashback_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={cashback_navigation_config} />
  );
}
