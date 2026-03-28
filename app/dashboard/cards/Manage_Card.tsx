import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config'
import Operational_Layout_Config from '@/components/layouts/Operation_Data_Layout_Config'
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook'
import React, { Fragment } from 'react'
import { Cards_Provider } from '@/contexts/dashboard_context/cards_context'
import Manage_Card_View from '@/views/dashobard_views/cards_view/manage_card_view/Manage_Card_View'
import Manage_Card_Modal from '@/views/dashobard_views/cards_view/manage_card_view/Manage_Card_Modal'

const Cards_First_Page = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Cards_Provider>
              <Manage_Card_Modal>
                <Manage_Card_View/>
              </Manage_Card_Modal>
            </Cards_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  )
}

export default Cards_First_Page