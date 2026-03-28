import { profile_index_screen_style } from '@/styles/components_styles/widget_styles/profile_index_screen_styles';
import { settings_menu_list_props } from '@/types/components_types/widget_type';
import { router } from 'expo-router';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Divider from '../ui/Divider';
import App_Text from '../ui/Text';
import Row_Label from '../widget/RowLabel';

const Profile_Settings_Menu_List: React.FC<settings_menu_list_props> = ({
  data,
  onItemPress,
}) => {
  return (
    <View>
      {/* List Items of settings menu */}
      {data.map((data, index) => (
        <View
          key={index}
          style={profile_index_screen_style.listItemStyleComponent}
        >
          <App_Text
            title={data?.text}
            style={profile_index_screen_style.listItemStyleText}
          />

          <View style={profile_index_screen_style.subListItemStyleComponent}>
            {data?.list?.map((item: any, key: any) => (
              <View key={key}>
                <TouchableOpacity
                  key={index}
                  style={profile_index_screen_style.listItemStyle}
                  onPress={() => router.push(item.route)}
                >
                  <Row_Label
                    title={item.name}
                    Icon={item.icon}
                    right_arrow={true}
                  />

                  <Divider />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

export default Profile_Settings_Menu_List;
