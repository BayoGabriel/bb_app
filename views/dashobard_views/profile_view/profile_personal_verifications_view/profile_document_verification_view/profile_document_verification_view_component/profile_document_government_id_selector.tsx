import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import Label_Input_Selector from '@/components/ui/inputs/LabelInputSelector';
import { document_verification_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/document_verification_style';
import { government_id_selector_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';

const Profile_Document_Government_ID_Selector: React.FC<
  government_id_selector_props
> = ({ selectedId, control, onOpenModal }) => {
  const hasSelectedID = selectedId && Object.keys(selectedId).length > 0;
  const isNIN =
    selectedId?.title?.toLowerCase() === 'national identification number';

  return (
    <>
      <Label_Input_Selector
        label="Government issued ID"
        value={selectedId?.title}
        placeholder="Select an ID type"
        setShowModal={onOpenModal}
      />

      {hasSelectedID && (
        <View style={document_verification_styles.size}>
          <App_Input_Text
            title={selectedId?.title || ''}
            placehoder="Enter ID number"
            keyboardType={isNIN ? 'numeric' : 'numbers-and-punctuation'}
            control={control}
            name="IDNumber"
          />
        </View>
      )}

      {hasSelectedID && !isNIN && (
        <View>
          <App_Input_Text
            title="National Identification Number (NIN)"
            placehoder="National Identification Number (NIN)"
            keyboardType="numeric"
            control={control}
            name="NIN"
          />
        </View>
      )}
    </>
  );
};

export default Profile_Document_Government_ID_Selector;
