import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Security_Provider } from '@/contexts/dashboard_context/security_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Security_Modal from '@/views/dashobard_views/security/security_first_view.tsx/Security_First_Modal';
import Security_First_View from '@/views/dashobard_views/security/security_first_view.tsx/Security_First_View';
import { Fragment } from 'react';

const Security = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Security_Provider>
            <Security_Modal>
              <Security_First_View />
            </Security_Modal>
          </Security_Provider>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Security;
