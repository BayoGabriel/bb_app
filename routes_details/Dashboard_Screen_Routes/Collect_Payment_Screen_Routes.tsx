import { collect_payment_navigation_config } from '@/navigations/dashboard_navigations/collect_payment_navigation'
import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout'

export default function Cards_Screen_Routes() {
  return (
    <Navigation_Route_Layout screens={collect_payment_navigation_config} />
  )
}
