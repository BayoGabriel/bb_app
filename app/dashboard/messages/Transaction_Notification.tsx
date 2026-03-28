import React, { Fragment } from "react";
import Transaction_Notification_View from "@/views/dashobard_views/tsansaction_notification_view/Transaction_Notification_View";
import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import { Notification_Provider } from "@/contexts/dashboard_context/notification_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";

const Transaction_Notification = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Notification_Provider>
            <Transaction_Notification_View />
          </Notification_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Transaction_Notification;
