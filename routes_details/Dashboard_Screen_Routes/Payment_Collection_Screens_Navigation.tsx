import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { payment_collection_navigation_config } from '@/navigations/dashboard_navigations/payment_collection_navigation_config';

export function Payment_Collection_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={payment_collection_navigation_config} />
  );
}
