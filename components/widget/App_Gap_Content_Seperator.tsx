import { App_Gap_Content_SeperatorType } from '@/types/general_types/general_type';
import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

/**
 * AppGapContentSeperator Component
 *
 * A layout component to separate two content containers with a specified gap.
 *
 * @param {ReactNode} props.containerOne - The content to be displayed in the first container.
 * @param {ReactNode} props.containerTwo - The content to be displayed in the second container.
 * @param {number} props.gap - The gap between the two containers.
 */

const App_Gap_Content_Seperator = ({
  containerOne,
  containerTwo,
  gap,
  containerStyle,
}: App_Gap_Content_SeperatorType) => {
  return (
    <View style={[styles.container, { gap: gap }, containerStyle]}>
      {containerOne}
      {containerTwo}
    </View>
  );
};

const styles = StyleSheet.create({ container: { flexDirection: 'column' } });

export default App_Gap_Content_Seperator;
