import { ReactNode } from 'react';
import { FlatList } from 'react-native';
import { AnimatedRef, SharedValue } from 'react-native-reanimated';
import { on_boarding_data_type } from './general_types/general_type';

export type custom_button_type = {
  dataLength: number;
  flatListIndex: SharedValue<number>;
  flatListRef: AnimatedRef<FlatList<on_boarding_data_type>>;
  x: SharedValue<number>;
};

export type on_boarding_rending_items = {
  index: number;
  x: SharedValue<number>;
  item: on_boarding_data_type;
};

export type on_boarding_pagination_types = {
  data: on_boarding_data_type[];
  x: SharedValue<number>;
};

export interface animation_interface {
  Component?: ReactNode;
  style?: any;
}

export interface success_wrapper_props {
  title: string;
  subTitle: string;
  handleButtonPress?: () => void;
}
