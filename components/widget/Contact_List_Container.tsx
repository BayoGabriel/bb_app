import { BUSINESS_LOGO, Profile_Icon } from '@/assets';
import { contact_list_container_styles } from '@/styles/components_styles/widget_styles/contact_list_container_styles';
import { contact_list_container_type } from '@/types/components_types/widget_type';
import { TouchableOpacity } from '@gorhom/bottom-sheet';
import React from 'react';
import { Image, Pressable, View } from 'react-native';
import App_Text from '../ui/Text';

const Contact_List_Container = ({
  pattern = false,
  name,
  number,
  getUserDetails,
  sendUserInvite,
}: contact_list_container_type) => {
  return (
    <View style={contact_list_container_styles.container}>
      <View style={contact_list_container_styles.containerWrapper}>
        <TouchableOpacity
          onPress={getUserDetails}
          style={contact_list_container_styles.containerWrapperContent}
        >
          <View style={contact_list_container_styles.imageWrapper}>
            <Profile_Icon />
          </View>

          <View style={contact_list_container_styles.bodyContent}>
            <View style={contact_list_container_styles.bodyContentMajor}>
              <App_Text
                title={name}
                style={contact_list_container_styles.bodyContentMajorTitle}
              />

              <View style={contact_list_container_styles.bodyContentMajorState}>
                {pattern && (
                  <Image
                    source={BUSINESS_LOGO}
                    style={
                      contact_list_container_styles.bodyContentMajorStateLogo
                    }
                  />
                )}
              </View>
              <App_Text
                title={number}
                style={
                  contact_list_container_styles.bodyContentMajorStateSubTitle
                }
              />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {!pattern && (
        <Pressable
          onPress={sendUserInvite}
          style={contact_list_container_styles.BodyContentMinor}
        >
          <App_Text
            title=""
            style={contact_list_container_styles.BodyContentMinorText}
          />
        </Pressable>
      )}
    </View>
  );
};

export default Contact_List_Container;
