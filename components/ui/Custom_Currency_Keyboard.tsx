import { Biometric_Icon, Cancel_Back_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { keyboard_numbers } from '@/constants/data/general_data/keyboard_data';
import { handle_currency_keypad } from '@/helper_functions/general_helper_function/handle_currency_keypad';
import { custom_currency_keyboard } from '@/styles/components_styles/ui_styles/custom_currency_keyboard';
import { custom_keyboard_props } from '@/types/components_types/ui_types';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Custom_Currency_Keyboard: React.FC<custom_keyboard_props> = ({
  emptyButton = true,
  onFinger,
  dot,
  setLoaderModalIndicator,
  value,
  setValue,
  debounced,
}) => {
  const handleKeyPress = (key: any) => {
    handle_currency_keypad({
      key,
      maxDecimals: 2,
      value,
      setValue,
      onChange: debounced,
      setLoader: setLoaderModalIndicator,
    });
  };

  return (
    <View style={custom_currency_keyboard.keyboard}>
      {keyboard_numbers?.map((item, key) => (
        <View style={custom_currency_keyboard.row} key={key}>
          {item?.map((data, ind) => (
            <TouchableOpacity
              onPress={() => handleKeyPress(data)}
              style={custom_currency_keyboard.button}
              key={ind}
            >
              <Text style={custom_currency_keyboard.buttonText}>{data}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <View style={custom_currency_keyboard.row}>
        {emptyButton ? (
          <View style={custom_currency_keyboard.button}>
            <Text style={custom_currency_keyboard.buttonText}></Text>
          </View>
        ) : dot ? (
          <TouchableOpacity
            onPress={() => handleKeyPress('.')}
            style={custom_currency_keyboard.button}
          >
            <Text style={custom_currency_keyboard.buttonText}>.</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[
              custom_currency_keyboard.button,
              { backgroundColor: COLORS.transparent },
            ]}
            onPress={onFinger}
          >
            <View style={custom_currency_keyboard.imageStyle}>
              <Biometric_Icon />
            </View>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => handleKeyPress('0')}
          style={custom_currency_keyboard.button}
        >
          <Text style={custom_currency_keyboard.buttonText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleKeyPress('Delete')}
          style={custom_currency_keyboard.deleteButton}
        >
          <View style={custom_currency_keyboard.imageStyle}>
            <Cancel_Back_Icon />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Custom_Currency_Keyboard;
