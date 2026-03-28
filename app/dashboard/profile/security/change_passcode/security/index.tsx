import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import { Security_Provider } from "@/contexts/dashboard_context/security_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import Change_Passcode_Modal from "@/views/dashobard_views/security/change_passcode/Change_Passcode_Modal";
import Change_Passcode_Security from "@/views/dashobard_views/security/change_passcode/Change_Passcode_Security";
import { Fragment } from "react";

const Sign_In_Options = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Security_Provider>
              <Change_Passcode_Modal>
                <Change_Passcode_Security />
              </Change_Passcode_Modal>
            </Security_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Sign_In_Options;
