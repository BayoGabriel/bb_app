import React, { Fragment } from "react";
import Payment_Status_View from "@/views/dashobard_views/payment_collection/payment_status_view/Payment_Status_View";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";

const Payment_Status = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Payment_Status_View />
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Payment_Status;
