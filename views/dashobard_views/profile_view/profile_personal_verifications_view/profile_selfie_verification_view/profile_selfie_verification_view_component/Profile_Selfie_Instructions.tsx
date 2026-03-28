import { COLORS } from '@/constants/Colors';
import { profile_selfie_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_selfie_styles';
import { selfie_instructions_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Text, View } from 'react-native';

const Profile_Selfie_Instructions: React.FC<selfie_instructions_props> = ({
  instructions,
}) => {
  return (
    <View style={profile_selfie_styles.containerOne}>
      {instructions.map((instruction, index) => (
        <View key={index} style={profile_selfie_styles.containerOneContent}>
          <View style={profile_selfie_styles.containerOneContentIcon}>
            <Ionicons name={'ellipse'} size={10} color={COLORS.lightBlack} />
          </View>
          <Text style={profile_selfie_styles.containerOneContentText}>
            {instruction.text}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default Profile_Selfie_Instructions;
