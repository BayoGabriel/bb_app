import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { dashboard_navigation_config } from '@/navigations/dashboard_navigations/dashboard_navigation';

export default function Dashboard_Screens_Navigation() {
  return <Navigation_Route_Layout screens={dashboard_navigation_config} />;
}
