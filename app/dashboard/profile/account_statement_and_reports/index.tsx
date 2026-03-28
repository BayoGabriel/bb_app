import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import { Account_Statement_Provider } from "@/contexts/dashboard_context/account_statement_reports_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import Account_Statement_And_Report_Modal from "@/views/dashobard_views/account_statement_and_reports_view/Account_Statement_And_Report_Modal";
import Account_Statement_And_Reports_View from "@/views/dashobard_views/account_statement_and_reports_view/Account_Statement_And_Reports_View";
import { Fragment } from "react";

const Account_Statement_And_Reports_Page = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Account_Statement_Provider>
              <Account_Statement_And_Report_Modal>
                <Account_Statement_And_Reports_View />
              </Account_Statement_And_Report_Modal>
            </Account_Statement_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Account_Statement_And_Reports_Page;
