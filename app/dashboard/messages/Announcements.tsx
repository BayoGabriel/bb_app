import React, { Fragment } from "react";
import Announcement_View from "@/views/dashobard_views/announcement_view/Announcement_View";
import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import { Notification_Provider } from "@/contexts/dashboard_context/notification_context";

const Announcements = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Notification_Provider>
            <Announcement_View />
          </Notification_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Announcements;
