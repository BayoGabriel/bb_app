import { COLORS } from '@/constants/Colors';
import { contact_list_view_styles } from '@/styles/components_styles/shared_styles/contact_list_view_styles';
import { search_input_props } from '@/types/components_types/widget_type';
import React from 'react';
import { TextInput, View } from 'react-native';

const Search_Input: React.FC<search_input_props> = ({
  value,
  onChangeText,
  placeholder = 'Search',
  leftIcon,
}) => {
  return (
    <View style={contact_list_view_styles.inputContainer}>
      <View style={contact_list_view_styles.inputContent}>
        {leftIcon && (
          <View style={contact_list_view_styles.inputContentImage}>
            {leftIcon}
          </View>
        )}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          selectionColor={COLORS.midnightBlue}
          style={contact_list_view_styles.inputContentInput}
        />
      </View>
    </View>
  );
};

export default Search_Input;
