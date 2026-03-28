import { COLORS } from '@/constants/Colors';
import { app_select_business_type_style } from '@/styles/components_styles/modal_styles/app_select_business_type_styles';
import { search_input_selection_props } from '@/types/components_types/widget_type';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { TextInput, View } from 'react-native';

const Search_Input_Selection = ({
  placeholder,
  value,
  onChangeText,
  style,
}: search_input_selection_props) => {
  return (
    <View style={[app_select_business_type_style.searchContainer, style]}>
      <MaterialIcons
        name="search"
        size={24}
        color={COLORS.greyLigthText}
        style={app_select_business_type_style.searchIcon}
      />
      <TextInput
        style={app_select_business_type_style.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default Search_Input_Selection;
