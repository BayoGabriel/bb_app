import Navigation_Route_Layout from "@/layouts/Navigation_Screens_Route_Layout";
import { account_limit_navigation } from "@/navigations/dashboard_navigations/account_limit_navigation";

export function Account_Limit_Screen_Routes() {
  return <Navigation_Route_Layout screens={account_limit_navigation} />;
}
