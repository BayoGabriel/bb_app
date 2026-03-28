import { COLORS } from '@/constants/Colors';
import { select_bank_styles } from '@/styles/components_styles/ui_styles/select_comp_styles';
import { label_input_selector_interface } from '@/types/components_types/ui_types';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Label_Input_Selector({
  label,
  value,
  error,
  disabled,
  clearError,
  setShowModal,
  inputStyle,
  onSelect,
  placeholder = 'Select Bank',
  hiddleForwardIcon,
  selectContainerStyle,
  child,
  logo,
}: label_input_selector_interface) {
  // State to track whether the input is focused or not
  // const [isFocused, setIsFocused] = useState(false);

  // const [showBank, setShowBank] = useState(false)
  return (
    <TouchableOpacity onPress={setShowModal}>
      <View style={select_bank_styles.labelInputSelectorContainerStyle}>
        <View>
          <Text style={[select_bank_styles.labelSelectorTopText]}>{label}</Text>
          <View style={select_bank_styles.labelSelectionStylContainer}>
            <View style={select_bank_styles.textIconContainer}>
              {child}
              <Text
                style={[
                  select_bank_styles.labelSelectorTextLabelStyle,
                  (value !== undefined || value === null) &&
                    select_bank_styles.labelSelectorTextLabelStyleSeleted,
                ]}
                numberOfLines={1}
              >
                {value !== undefined || value === null
                  ? value?.length > 20
                    ? `${value?.slice(0, 32)}...`
                    : value
                  : placeholder}
              </Text>
            </View>
          </View>
        </View>
        {!hiddleForwardIcon && (
          <Ionicons
            name="caret-down"
            size={20}
            // style={select_bank_styles.dropIconStyle}
            color={COLORS.primaryBlack}
          />
        )}
      </View>
      {error && (
        <Text style={select_bank_styles.errorStyle}>{error || null}</Text>
      )}
    </TouchableOpacity>
  );
}
