import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import {
  dashboard_bills_navigation_config,
  dashboard_bills_tv_navigation_config,
} from '@/navigations/dashboard_navigations/dashboard_bills_navigation';

export function Dashboard_Bills_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={dashboard_bills_navigation_config} />
  );
}

export function Dashboard_Bills_Tv_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={dashboard_bills_tv_navigation_config} />
  );
}
