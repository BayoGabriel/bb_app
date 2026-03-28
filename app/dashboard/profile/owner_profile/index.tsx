import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Owner_Profile_View from '@/views/dashobard_views/profile_view/owner_profile/Owner_Profile_View';
import { Fragment } from 'react';

const Owner_Profile = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          {/* <Owner_Profile_Provider>
                <Owner_Profile_Modal> */}
          <Owner_Profile_View />
          {/* </Owner_Profile_Modal>
            </Owner_Profile_Provider> */}
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Owner_Profile;
