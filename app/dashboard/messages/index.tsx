import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Notification_Provider } from '@/contexts/dashboard_context/notification_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Messages_Modal from '@/views/dashobard_views/messages_view/Messages_Modal';
import Messages_View from '@/views/dashobard_views/messages_view/Messages_View';
import React, { Fragment } from 'react';

const index = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Notification_Provider>
            <Messages_Modal>
              <Messages_View />
            </Messages_Modal>
          </Notification_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default index;
