import { profile_info_section_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';
import Profile_Major_Business_Info_Card from './Profile_Major_Business_Info_Card';

const Profile_Info_Major_Business_Section: React.FC<
  profile_info_section_props
> = ({ sections }) => {
  return (
    <View style={{ gap: 20 }}>
      {sections.map((section, index) => (
        <Profile_Major_Business_Info_Card key={index} {...section} />
      ))}
    </View>
  );
};

export default Profile_Info_Major_Business_Section;
