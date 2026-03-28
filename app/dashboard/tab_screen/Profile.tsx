import User_Layout_Config from '@/components/layouts/Dashboard_Layout_Config';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Profile_First_View_Modal from '@/views/dashobard_views/profile_view/profile_first_view/Profile_First_View_Modal';
import Profile_First_View_Screen from '@/views/dashobard_views/profile_view/profile_first_view/Profile_First_View_Screen';
import React, { Fragment } from 'react';

const Profile = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Profile_First_View_Modal>
            <Profile_First_View_Screen />
          </Profile_First_View_Modal>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Profile;
