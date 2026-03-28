import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { transaction_navigation_config } from '@/navigations/dashboard_navigations/transaction_navigation';

export default function Transaction_Screens_Navigation() {
  return <Navigation_Route_Layout screens={transaction_navigation_config} />;
}
