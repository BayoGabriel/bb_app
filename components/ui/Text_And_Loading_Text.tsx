import { text_and_loading_text_style } from '@/styles/components_styles/ui_styles/text_and_loading_text';
import { app_text_column_wrapper_type } from '@/types/components_types/ui_types';
import React, { memo } from 'react';
import { Text, View } from 'react-native';
import { Skeleton_Super_Saver } from '../shared/Skeleton';
import { Currency_Formatter } from '../widget/CurrencyFormatter';

const Text_And_Loading_Text = ({
  firstText,
  secondText,
  containerStyle,
  firstTextStyle,
  secondTextStyle,
  loading,
  loaderWidth,
  loaderHeight,
  children,
  text_label = true,
}: app_text_column_wrapper_type) => {
  return (
    <View style={[text_and_loading_text_style.container, containerStyle]}>
      <View style={text_and_loading_text_style.containerWrapper}>
        <Text
          style={[text_and_loading_text_style.firstTextStyle, firstTextStyle]}
        >
          {firstText}
        </Text>

        {children && <View>{children}</View>}
      </View>

      {loading ? (
        <Skeleton_Super_Saver
          width={loaderWidth ?? '100%'}
          height={loaderHeight ?? 20}
        />
      ) : (
        <>
          {text_label ? (
            <Text
              style={[
                text_and_loading_text_style.secondTextStyle,
                secondTextStyle,
              ]}
            >
              {secondText}
            </Text>
          ) : (
            <Currency_Formatter
              value={secondText}
              currency={`₦`}
              textStlyes={[
                text_and_loading_text_style.secondTextStyle,
                secondTextStyle,
              ]}
            />
          )}
        </>
      )}
    </View>
  );
};

export default memo(Text_And_Loading_Text);
