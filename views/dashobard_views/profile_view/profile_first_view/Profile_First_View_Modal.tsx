import profile_view_model from '@/api/models/dashboard_model/profile_model/profile_view_model';
import Profile_Logout_Modal from '@/components/modals/Profile_Logout_Modal';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_First_View_Modal = ({ children }: children_Props) => {
  const { logoutRef, handleLocalStorage, loaderMessage } = profile_view_model();

  const status = {};

  return (
    <Fragment>
      {children}

      <Profile_Logout_Modal
        logoutRef={logoutRef}
        handeLocalStorage={handleLocalStorage}
        loaderMessage={loaderMessage}
      />
    </Fragment>
  );
};

export default Profile_First_View_Modal;
