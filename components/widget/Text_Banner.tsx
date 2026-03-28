import { COLORS } from '@/constants/Colors';
import { text_banner_styles } from '@/styles/components_styles/widget_styles/text_banner_styles';
import { banner_infetace } from '@/types/components_types/widget_type';
import { Text, View } from 'react-native';

export default function Text_Banner({
  leadingIcon = false,
  trailingIcon = false,
  title = 'Send money to anther bodoapp Account at',
  desciption = 'Zero Fees',
  descriptionStyle,
  titleColor = COLORS.Primary,
  containerBackgroundColor = COLORS.pastelGreen,
  leadingIconBackgroundColor = COLORS.Primary,
  trailingIconBackgroundColor = COLORS.Primary,
  justifyContentOff = true,
}: banner_infetace) {
  return (
    <View
      style={[
        justifyContentOff
          ? text_banner_styles.container
          : text_banner_styles.containerJustityOff,
        { backgroundColor: containerBackgroundColor },
      ]}
    >
      {leadingIcon && (
        <View
          style={[
            text_banner_styles.zeroStyle,
            { backgroundColor: leadingIconBackgroundColor },
          ]}
        >
          <Text style={[text_banner_styles.descriptionStyle, descriptionStyle]}>
            {desciption}
          </Text>
        </View>
      )}
      <Text style={[text_banner_styles.titleStyle, { color: titleColor }]}>
        {title}
      </Text>

      {trailingIcon && (
        <View
          style={[
            text_banner_styles.zeroStyle,
            { backgroundColor: trailingIconBackgroundColor },
          ]}
        >
          <Text style={[text_banner_styles.descriptionStyle, descriptionStyle]}>
            {desciption}
          </Text>
        </View>
      )}
    </View>
  );
}
