import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Account_Tier_Provider } from '@/contexts/dashboard_context/account_limit_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Account_Limit_View from '@/views/dashobard_views/profile_view/account_limit/Account_Limit_View';
import { Fragment } from 'react';

const Account_Limit = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Account_Tier_Provider>
            <Account_Limit_View />
          </Account_Tier_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Account_Limit;
