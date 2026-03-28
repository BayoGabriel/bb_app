import { cards_navigation_config } from '@/navigations/dashboard_navigations/cards_config'
import Navigation_Route_Layout from '@/layouts/Navigation_Screens_Route_Layout'

export default function Cards_Screen_Routes() {
  return (
    <Navigation_Route_Layout screens={cards_navigation_config} />
  )
}
