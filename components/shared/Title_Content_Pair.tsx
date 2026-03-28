import { gap_content_row_props } from '@/types/general_types/general_type';
import React from 'react';
import App_Text from '../ui/Text';
import App_Gap_Content_Seperator from '../widget/App_Gap_Content_Seperator';

const Title_Content_Pair: React.FC<gap_content_row_props> = ({
  title,
  content,
  gap = 15,
  titleStyle,
  contentStyle,
  containerStyle,
}) => {
  return (
    <App_Gap_Content_Seperator
      containerStyle={containerStyle}
      containerOne={
        <>{title && <App_Text title={title} style={titleStyle} />}</>
      }
      containerTwo={<App_Text title={content} style={contentStyle} />}
      gap={gap}
    />
  );
};

export default Title_Content_Pair;
