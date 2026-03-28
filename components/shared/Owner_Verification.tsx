import { Small_Circle_Down_Arrow, Small_Circle_Up_Arrow } from '@/assets';
import { owner_verification_style } from '@/styles/components_styles/shared_styles/owner_verification_styles';
import { owner_verification_props } from '@/types/components_types/shared_types';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';
import Verification_List_Renderer from '../widget/Verification_List_Renderer';

const Owner_Verification = ({
  verifyState,
  excludeKeys = [],
  verificationMap,
  title,
}: owner_verification_props) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  return (
    <View style={owner_verification_style.dropdownHeader_container}>
      <TouchableOpacity
        onPress={toggleDropdown}
        style={owner_verification_style.dropdownHeader}
      >
        <App_Text
          title={title}
          style={owner_verification_style.dropdownTitle}
        />

        <View style={owner_verification_style.toggle}>
          <Text style={owner_verification_style.toggleText}>
            {!isDropdownVisible ? 'Show' : 'Hide'}
          </Text>
          {!isDropdownVisible ? (
            <View style={{ width: 15, height: 15 }}>
              <Small_Circle_Down_Arrow />
            </View>
          ) : (
            <View style={{ width: 15, height: 15 }}>
              <Small_Circle_Up_Arrow />
            </View>
          )}
        </View>
      </TouchableOpacity>

      {isDropdownVisible && verifyState && (
        <Verification_List_Renderer
          verifyState={verifyState}
          excludeKeys={excludeKeys}
          verificationMap={verificationMap}
        />
      )}
    </View>
  );
};

export default Owner_Verification;
