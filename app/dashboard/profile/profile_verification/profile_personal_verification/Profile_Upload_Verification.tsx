import { App_Screen_Extra_Context } from '@/contexts/context';
import { Profile_Document_State_Provider } from '@/contexts/dashboard_context/profile_document_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { profile_document_verification_extention_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import Profile_Upload_Verification_View_Modal from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_upload_verification_view/Profile_Upload_Verification_View_Modal';
import Profile_Upload_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_upload_verification_view/Profile_Upload_Verification_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';

const Profile_Upload_Verification = () => {
  const {
    NIN,
    IDNumber,
    typeOfID,
    DocumentNumber,
    DocumentImage,
  }: profile_document_verification_extention_type = useLocalSearchParams();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ DocumentNumber, DocumentImage, NIN, IDNumber, typeOfID }}
      >
        <Global_Modal_Provider>
          <Success_Context_Provider>
            <Profile_Document_State_Provider>
              <Profile_Upload_Verification_View_Modal>
                <Profile_Upload_Verification_View_Screen />
              </Profile_Upload_Verification_View_Modal>
            </Profile_Document_State_Provider>
          </Success_Context_Provider>
        </Global_Modal_Provider>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Profile_Upload_Verification;
