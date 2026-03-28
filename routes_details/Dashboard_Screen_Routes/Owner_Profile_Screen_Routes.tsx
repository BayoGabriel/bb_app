import Navigation_Route_Layout from "@/layouts/Navigation_Screens_Route_Layout";
import { owner_profile_navigation } from "@/navigations/dashboard_navigations/owner_profile_navigation";

export function Owner_Profile_Screen_Routes() {
  return <Navigation_Route_Layout screens={owner_profile_navigation} />;
}
