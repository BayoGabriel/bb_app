import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { root_navigation_config } from '@/navigations/root_navigation';

export function Root_Screens_Navigation() {
  return <Navigation_Route_Layout screens={root_navigation_config} />;
}
