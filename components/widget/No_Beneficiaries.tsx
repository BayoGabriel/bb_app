import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { overview_todo_type } from '@/types/components_types/layout_types';
import { MotiView } from 'moti';
import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Divider from '../ui/Divider';
import Empty_Container from './Empty_Container';

const No_Beneficiaries = ({ title, todoContainer }: overview_todo_type) => {
  return (
    <MotiView
      style={[
        { padding: 20, backgroundColor: COLORS.white, width: '100%' },
        todoContainer,
      ]}
    >
      {title && (
        <View style={styles.toDoStyles}>
          <Text style={styles.recentStyle}>{title}</Text>
          <Divider />
        </View>
      )}

      <Empty_Container title={'No beneficiaries have been saved'} />
    </MotiView>
  );
};

export default memo(No_Beneficiaries);

const styles = StyleSheet.create({
  toDoStyles: {
    gap: 10,
    // marginBottom: 5
  },

  recentStyle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
  },
});
