import Search_Svg from '@/assets/svgs/Search_Svg';
import { business_rename_management_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_rename_management_styles';
import { search_input_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { TextInput, View } from 'react-native';

const Search_Input = ({
  handle_search_users,
  search_query,
}: search_input_props) => {
  return (
    <View style={business_rename_management_styles.searchContainer}>
      <View style={business_rename_management_styles.searchSvg}>
        <View style={{ width: 24, height: 24 }}>
          <Search_Svg />
        </View>
        <TextInput
          placeholder="Search"
          value={search_query || ''}
          style={business_rename_management_styles.inputStyle}
          onChangeText={handle_search_users}
        />
      </View>
    </View>
  );
};

export default Search_Input;
