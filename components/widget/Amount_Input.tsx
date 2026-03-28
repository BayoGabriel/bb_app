import { Down_Arrow } from '@/assets';
import { amount_input_styles } from '@/styles/components_styles/widget_styles/amount_input_styles';
import React from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Network_Loader_Icons } from '../ui/Network_Icon_Loader';

export default function Amount_Input(props: {
  label?: string;
  value?: string;
  selectItem?: string;
  selectItemPlaceholder?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  onChangedText: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  clearError?: () => void;
  setShowModal?: () => void;
  inputStyle?: any;
  isTrailing?: boolean;
  isLeading?: boolean;
  trailingIcon?: any;
  trailingOnPress?: () => void;
  maxLength?: number;
  checker?: boolean;
  image?: any;
  leftContainer?: any;
  selfImage?: boolean;
  showLabel?: boolean;
}) {
  return (
    <View>
      <View style={amount_input_styles.inputContainerStyle}>
        {props.isLeading && (
          <TouchableOpacity
            style={[amount_input_styles.leftContainer, props.leftContainer]}
            onPress={props.setShowModal}
          >
            {props.selfImage ? (
              <Network_Loader_Icons intialValue={props?.image} />
            ) : (
              <Image
                source={props?.image}
                style={amount_input_styles.leftIconStyle}
              />
            )}
            <Text numberOfLines={1}>
              {props.selectItem !== undefined || props.selectItem === null
                ? props.selectItem?.length > 10
                  ? `${props.selectItem?.slice(0, 10)}...`
                  : props.selectItem
                : props.selectItemPlaceholder}
            </Text>

            <View style={amount_input_styles.leftIconStyle_more}>
              <Down_Arrow />
            </View>
          </TouchableOpacity>
        )}
        <View
          style={{
            width: props.checker ? '50%' : '85%',
          }}
        >
          {props.showLabel && (
            <Text style={amount_input_styles.usernameStyle}>{props.label}</Text>
          )}

          <TextInput
            value={props.value}
            style={
              props.checker
                ? amount_input_styles.middleContainer
                : amount_input_styles.middleNonContainer
            }
            autoCorrect={false}
            placeholder={props.placeholder}
            onChangeText={props.onChangedText}
            keyboardType="numeric"
            placeholderTextColor="#ede9e9"
            editable={!props.disabled}
            maxLength={props.maxLength}
            onFocus={props.onFocus}
            onBlur={props.onBlur}
            onEndEditing={() => console.log('seasonkd')}
          />
        </View>

        {props.checker ? (
          <TouchableOpacity
            onPress={props.trailingOnPress}
            style={amount_input_styles.rightContainer}
          >
            <Image
              source={props.trailingIcon}
              style={amount_input_styles.iconStyle}
            />
          </TouchableOpacity>
        ) : (
          props.isTrailing && (
            <TouchableOpacity onPress={props.trailingOnPress}>
              <Image
                source={props.trailingIcon}
                style={amount_input_styles.iconStyle}
              />
            </TouchableOpacity>
          )
        )}
      </View>
    </View>
  );
}
