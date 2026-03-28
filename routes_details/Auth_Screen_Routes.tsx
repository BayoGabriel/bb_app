import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout';
import { auth_navigation_config } from '@/navigations/auth_navigations/auth_navigation';
import { sign_in_navigation_config } from '@/navigations/auth_navigations/sign_in_navigation_config';
import { sign_up_navigation_config } from '@/navigations/auth_navigations/sign_up_navigation_config';
import { forgot_password_navigation_config } from '@/navigations/auth_navigations/forgot_password_navigation_config';

export default function Auth_Screens_Navigation() {
  return <Navigation_Route_Layout screens={auth_navigation_config} />;
}

export function Sign_Up_Screens_Navigation() {
  return <Navigation_Route_Layout screens={sign_up_navigation_config} />;
}
export function Forgot_Password_Screens_Navigation() {
  return <Navigation_Route_Layout screens={forgot_password_navigation_config} />;
}

export function Sign_In_Screens_Navigation() {
  return <Navigation_Route_Layout screens={sign_in_navigation_config} />;
}
