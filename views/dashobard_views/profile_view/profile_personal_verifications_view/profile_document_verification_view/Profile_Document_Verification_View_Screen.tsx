import profile_document_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_document_verification_model';
import { COLORS } from '@/constants/Colors';
import Profile_Description_Text_Component_Without_Children from '@/layouts/Profile_Description_Text_Component_Without_Children';
import React, { Fragment } from 'react';
import Profile_Document_Major_Screen from './profile_document_verification_view_component/Profile_Document_Major_Screen';

const Profile_Document_Verification_View_Screen = () => {
  const { control, selectedId, DocumentmodalRef, handleFormSubmit, formState } =
    profile_document_verification_model();

  return (
    <Fragment>
      <Profile_Description_Text_Component_Without_Children
        navTitle="Verify personal address"
        buttonTitle="Continue"
        title="Provide your identity type"
        content="Please select a valid government issued  form of identification."
        onPress={handleFormSubmit}
        MainContainerStyle={{ backgroundColor: COLORS.white }}
        hasButton={
          Object?.keys(selectedId && selectedId)?.length > 0 ? true : false
        }
        disable={!formState.isValid}
        children={
          <Profile_Document_Major_Screen
            selectedId={selectedId}
            control={control}
            onOpenModal={() => {
              DocumentmodalRef.current?.expand();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_Document_Verification_View_Screen;
