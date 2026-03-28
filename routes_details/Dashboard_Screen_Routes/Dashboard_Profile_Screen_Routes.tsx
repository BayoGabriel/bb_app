import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { dashboard_profile_navigation_config } from '@/navigations/dashboard_navigations/dashboard_profile_navigation';
import {
  dashboard_security_change_passcode_navigation_config,
  dashboard_security_change_passcode_security_navigation_config,
  dashboard_security_navigation_config,
} from '@/navigations/dashboard_navigations/dashboard_profile_security';
import {
  dashboard_business_profile_verification_navigation_config,
  dashboard_profile_business_verification_navigation_config,
  dashboard_profile_personal_verification_navigation_config,
  dashboard_profile_verification_navigation_config,
} from '@/navigations/dashboard_navigations/dashboard_profile_verification_navigation';

export function Dashboard_Profile_Screens_Navigation() {
  return (
    <Navigation_Route_Layout screens={dashboard_profile_navigation_config} />
  );
}

export function Dashboard_Profile_Security_Navigation() {
  return (
    <Navigation_Route_Layout screens={dashboard_security_navigation_config} />
  );
}

export function Dashboard_Profile_Security_Change_Passcode_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_security_change_passcode_navigation_config}
    />
  );
}
export function Dashboard_Profile_Security_Change_Passcode_Security_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_security_change_passcode_security_navigation_config}
    />
  );
}

export function Dashboard_Profile_Verification_Screens_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_profile_verification_navigation_config}
    />
  );
}

export function Dashboard_business_Profile_Verification_Screens_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_business_profile_verification_navigation_config}
    />
  );
}

export function Dashboard_Profile_Personal_Verification_Screens_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_profile_personal_verification_navigation_config}
    />
  );
}

export function Dashboard_Profile_Business_Verification_Screens_Navigation() {
  return (
    <Navigation_Route_Layout
      screens={dashboard_profile_business_verification_navigation_config}
    />
  );
}
