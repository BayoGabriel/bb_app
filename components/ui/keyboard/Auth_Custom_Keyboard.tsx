import { Biometric_Icon, Cancel_Back_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { keyboard_numbers } from '@/constants/data/general_data/keyboard_data';
import { auth_custom_keyboard_style } from '@/styles/components_styles/ui_styles/auth_custom_keyboard_styles';
import { Custom_Keyboard_Props } from '@/types/components_types/ui_types';
import React, { memo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Auth_Custom_Keyboard: React.FC<Custom_Keyboard_Props> = ({
  emptyButton = true,
  onFinger,
  dot,
  setPin,
}) => {
  const handleKeyPress = (key: string) => {
    if (key === 'Delete') {
      setPin((prevCode: string) => prevCode.slice(0, -1));
    } else {
      setPin((prevCode: string) =>
        prevCode.length < 6 ? prevCode + key : prevCode
      );
    }
  };

  return (
    <View style={auth_custom_keyboard_style.keyboard}>
      {keyboard_numbers?.map((item, key) => (
        <View style={auth_custom_keyboard_style.row} key={key}>
          {item?.map((data, ind) => (
            <TouchableOpacity
              onPress={() => handleKeyPress(data)}
              style={auth_custom_keyboard_style.button}
              key={ind}
            >
              <Text style={auth_custom_keyboard_style.buttonText}>{data}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <View style={auth_custom_keyboard_style.row}>
        {emptyButton ? (
          <View style={auth_custom_keyboard_style.button}>
            <Text style={auth_custom_keyboard_style.buttonText}></Text>
          </View>
        ) : dot ? (
          <TouchableOpacity
            onPress={() => handleKeyPress('.')}
            style={auth_custom_keyboard_style.button}
          >
            <Text style={auth_custom_keyboard_style.buttonText}>.</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[
              auth_custom_keyboard_style.button,
              { backgroundColor: COLORS.transparent },
            ]}
            onPress={onFinger}
          >
            <View style={auth_custom_keyboard_style.imageStyle}>
              <Biometric_Icon />
            </View>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => handleKeyPress('0')}
          style={auth_custom_keyboard_style.button}
        >
          <Text style={auth_custom_keyboard_style.buttonText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleKeyPress('Delete')}
          style={auth_custom_keyboard_style.deleteButton}
        >
          <View style={auth_custom_keyboard_style.imageStyle}>
            <Cancel_Back_Icon />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(Auth_Custom_Keyboard);
