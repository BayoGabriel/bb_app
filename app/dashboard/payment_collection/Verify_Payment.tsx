import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import { Face_Pay_Provider } from "@/contexts/dashboard_context/face_pay_context";
import { Set_Payment_Provider } from "@/contexts/dashboard_context/set_payment";
import { Verify_Payment_Provider } from "@/contexts/dashboard_context/verify_payment_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import Verify_Payment_Modal from "@/views/dashobard_views/payment_collection/verify_payment_view/Verify_Payment_Modal";
import Verify_Payment_View from "@/views/dashobard_views/payment_collection/verify_payment_view/Verify_Payment_View";
import { Fragment } from "react";

const Scan_To_Pay = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Set_Payment_Provider>
              <Verify_Payment_Provider>
              <Face_Pay_Provider>
                <Verify_Payment_Modal>
                  <Verify_Payment_View/>
                </Verify_Payment_Modal>
              </Face_Pay_Provider>
              </Verify_Payment_Provider>
            </Set_Payment_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Scan_To_Pay;
