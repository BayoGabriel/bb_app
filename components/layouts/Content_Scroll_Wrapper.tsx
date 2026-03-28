import { profile_global_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_global_styles';
import { content_scroll_wrapper_props } from '@/types/dashboard_types/general_dashboard_type';
import React, { memo } from 'react';
import { ScrollView, View } from 'react-native';
import Animation from '../widget/Animation';

const Content_Scroll_Wrapper: React.FC<content_scroll_wrapper_props> = ({
  children,
  LowerContent,
  contentStyleWrapper,
  UpperContent = true,
}) => {
  return (
    <View
      style={[profile_global_styles.scrollWrapperStyle, contentStyleWrapper]}
    >
      {UpperContent && (
        <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>
          <Animation Component={children} />
        </ScrollView>
      )}
      {LowerContent}
    </View>
  );
};

export default memo(Content_Scroll_Wrapper);
