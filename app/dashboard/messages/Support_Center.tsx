import React, { Fragment } from "react";
import Support_Center_View from "@/views/dashobard_views/support_center/Support_Center_View";
import { Notification_Provider } from "@/contexts/dashboard_context/notification_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";

const Support_Center = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Notification_Provider>
            <Support_Center_View />
          </Notification_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Support_Center;
