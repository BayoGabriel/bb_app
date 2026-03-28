import { Id_Document_Upload, Small_Check_Success_Green } from '@/assets';
import { owner_verification_style } from '@/styles/components_styles/shared_styles/owner_verification_styles';
import { verification_list_renderer_props } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import Verification_List from '../ui/Verification_List';

const Verification_List_Renderer = ({
  verifyState = {},
  excludeKeys = [],
  verificationMap = {},
}: verification_list_renderer_props) => {
  return (
    <View style={owner_verification_style.Container}>
      {Object?.entries(verifyState)?.map(([key, isVerified]) => {
        // Skip excluded keys
        if (excludeKeys?.includes(key)) return null;

        // Custom handling for "NIN"
        const verificationItem =
          key === 'NIN'
            ? { title: 'ID Document Upload', image: Id_Document_Upload }
            : verificationMap[key];

        if (!verificationItem) return null;

        return (
          <Verification_List
            key={key}
            title={verificationItem.title}
            Image={verificationItem.image}
            icon={
              isVerified ? (
                <View style={owner_verification_style.checkedCircleItem}>
                  <Small_Check_Success_Green />
                </View>
              ) : (
                <App_Text
                  title="Unverified"
                  style={owner_verification_style.border}
                />
              )
            }
          />
        );
      })}
    </View>
  );
};

export default Verification_List_Renderer;
