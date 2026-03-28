import { on_boarding_pagination_styles } from '@/styles/components_styles/widget_styles/dot_paginations_styles';
import { on_boarding_pagination_types } from '@/types/outter_types';
import React from 'react';
import { View } from 'react-native';
import Dot from '../ui/On_boarding_Dot';

const On_Boarding_Pagination = ({ data, x }: on_boarding_pagination_types) => {
  return (
    <View style={on_boarding_pagination_styles.paginationContainer}>
      {data.map((_, index) => {
        return <Dot index={index} x={x} key={index} />;
      })}
    </View>
  );
};

export default On_Boarding_Pagination;
