import { Empty_Icon } from '@/assets';
import { empty_container_styles } from '@/styles/components_styles/widget_styles/empty_container_styles';
import React from 'react';
import { Text, View } from 'react-native';

type E = {
  title: string;
};
export default function Empty_Container({ title }: E) {
  return (
    <View style={empty_container_styles.container}>
      <View style={empty_container_styles.Econtainer}>
        <Empty_Icon />
        <Text style={empty_container_styles.subt}>{title}</Text>
      </View>
    </View>
  );
}
