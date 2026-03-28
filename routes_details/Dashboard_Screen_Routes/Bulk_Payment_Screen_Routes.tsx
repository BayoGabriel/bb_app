import Navigation_Route_Layout from "@/layouts/Navigation_Screens_Route_Layout";
import { bulk_payment_navigation_config } from "@/navigations/dashboard_navigations/bulk_payment_navigation";

export default function Bulk_Payment_Screens_Navigation() {
  return <Navigation_Route_Layout screens={bulk_payment_navigation_config} />;
}
