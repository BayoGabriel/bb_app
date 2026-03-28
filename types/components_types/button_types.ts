import { DimensionValue, StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface auth_app_bottom_props {
  bottomChild?: any;
  buttonPress?: () => void;
  buttonPressLeft?: () => void;
  buttonDiable?: boolean;
  buttonText?: string;
  buttonLeftText?: string;
  buttonLeftDiable?: boolean;
  OneButton?: boolean;
  want_button?: boolean;
  isLoading?: boolean;
}

export type app_button_props = {
  fontSize?: number;
  titleColor?: string;
  marginTop?: number;
  backgroundColor?: string;
  width?: DimensionValue;
  height?: number;
  testID?: string;
  marginHorizontal?: number;
  onPress?: () => void;
  disable?: boolean;
  title?: string;
  borderRadius?: number;
  loading?: boolean;
  borderColor?: string;
  borderWidth?: number;
  style?: ViewStyle | any;
  indicator?: boolean;
};

export interface login_button_wrapper {
  handleButtonPress: () => void;
  disable?: boolean;
}

export interface account_button_props {
  title: string;
  onPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}
