import { list_skeleton_loader_styles } from '@/styles/components_styles/widget_styles/list_skeleton_loader_style';
import React from 'react';
import { View } from 'react-native';
import Skeleton from '../shared/Skeleton';

interface SkeletonLoaderProps {
  count: number;
  height: number;
}

const List_Skeleton_Loader = ({ count, height }: SkeletonLoaderProps) => {
  return (
    <View style={list_skeleton_loader_styles.LoaderState}>
      {Array.from({ length: count }, (_, index) => index + 1).map(
        (item, index) => (
          <View key={index} style={list_skeleton_loader_styles.viewAlign}>
            <Skeleton width={'100%'} height={height} />
          </View>
        )
      )}
    </View>
  );
};

export default List_Skeleton_Loader;
