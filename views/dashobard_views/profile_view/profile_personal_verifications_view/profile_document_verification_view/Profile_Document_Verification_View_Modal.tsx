import profile_document_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_document_verification_model';
import Custom_Selction_Modal from '@/components/modals/Custom_Selection_Modal';
import { ID_SELECTION_TYPE } from '@/constants/data/general_data/id_selection_type';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_Document_Verification_Modal = ({ children }: children_Props) => {
  const { DocumentmodalRef, setSelectedId, reset } =
    profile_document_verification_model();

  return (
    <Fragment>
      {children}

      <Custom_Selction_Modal
        ref={DocumentmodalRef}
        title="Select ID type"
        data={ID_SELECTION_TYPE}
        ComponentStyle={'33%'}
        HandleItems={(details) => {
          setSelectedId({ ...details });

          reset();

          DocumentmodalRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Profile_Document_Verification_Modal;
