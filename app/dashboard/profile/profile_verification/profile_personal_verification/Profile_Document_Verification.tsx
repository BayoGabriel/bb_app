import { use_profile_document_verification_form } from '@/api/form_handlers/dashboard_form_handlers/dashboard_profile_personal_form_handler';
import { App_Screen_Extra_Context } from '@/contexts/context';
import { Profile_Document_State_Provider } from '@/contexts/dashboard_context/profile_document_state_hook';
import { Success_Context_Provider } from '@/contexts/dashboard_context/use_sucess_context';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import { document_props_params } from '@/types/dashboard_types/profile_dashboard_view_types';
import Profile_Document_Verification_Modal from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_document_verification_view/Profile_Document_Verification_View_Modal';
import Profile_Document_Verification_View_Screen from '@/views/dashobard_views/profile_view/profile_personal_verifications_view/profile_document_verification_view/Profile_Document_Verification_View_Screen';
import { useLocalSearchParams } from 'expo-router';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Profile_Document_Verification = () => {
  const { DocumentNumber, DocumentImage }: document_props_params =
    useLocalSearchParams();

  const methods = use_profile_document_verification_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <App_Screen_Extra_Context.Provider
          value={{ DocumentNumber, DocumentImage }}
        >
          <Global_Modal_Provider>
            <Success_Context_Provider>
              <Profile_Document_State_Provider>
                <Profile_Document_Verification_Modal>
                  <Profile_Document_Verification_View_Screen />
                </Profile_Document_Verification_Modal>
              </Profile_Document_State_Provider>
            </Success_Context_Provider>
          </Global_Modal_Provider>
        </App_Screen_Extra_Context.Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Profile_Document_Verification;
