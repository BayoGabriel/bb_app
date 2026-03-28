import { use_otp_form_handlers } from "@/api/form_handlers/auth_form_handlers/general_auth_form_handlers";
import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import { App_Screen_Context } from "@/contexts/context";
import { Security_Provider } from "@/contexts/dashboard_context/security_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import { otp_screen_params_type } from "@/types/auth_types/general_auth_type";
import Reset_Transaction_Pin_First_View from "@/views/dashobard_views/security/reset_transaction_pin/Reset_Transaction_Pin_First_View";
import Reset_Transaction_Pin_Modal from "@/views/dashobard_views/security/reset_transaction_pin/Reset_Transaction_Pin_Modal";
import { useLocalSearchParams } from "expo-router";
import { Fragment } from "react";
import { FormProvider } from "react-hook-form";

const Reset_Transaction_Pin = () => {
  const methods = use_otp_form_handlers();

  const { otpRef, phoneNumber, authType }: otp_screen_params_type =
    useLocalSearchParams();
  return (
    <Fragment>
      <App_Screen_Context value={{ otpRef, phoneNumber, authType }}>
        <FormProvider {...methods}>
          <Global_Modal_Provider>
            <User_Layout_Config>
              <Operational_Layout_Config>
                <Security_Provider>
                  <Reset_Transaction_Pin_Modal>
                    <Reset_Transaction_Pin_First_View />
                  </Reset_Transaction_Pin_Modal>
                </Security_Provider>
              </Operational_Layout_Config>
            </User_Layout_Config>
          </Global_Modal_Provider>
        </FormProvider>
      </App_Screen_Context>
    </Fragment>
  );
};

export default Reset_Transaction_Pin;
