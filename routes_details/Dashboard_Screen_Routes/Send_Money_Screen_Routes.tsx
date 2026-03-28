import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { send_money_navigation_config } from '@/navigations/dashboard_navigations/send_money_navigation';

export default function Send_Money_Screens_Navigation() {
  return <Navigation_Route_Layout screens={send_money_navigation_config} />;
}
