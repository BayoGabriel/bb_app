import { Right_Arrow } from '@/assets';
import { row_label_styles } from '@/styles/components_styles/widget_styles/row_label_styles';
import { row_label_props } from '@/types/components_types/widget_type';
import { View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import App_Text from '../ui/Text';

const Row_Label: React.FC<row_label_props> = ({
  title,
  Icon,
  let_icon = true,
  right_arrow = false,
}) => {
  return (
    <View
      style={
        title
          ? row_label_styles.rowContainer
          : row_label_styles.rowContainerDeactiveBorder
      }
    >
      <View style={row_label_styles.rowSpace}>
        {let_icon && (
          <View style={{ width: moderateScale(30), height: moderateScale(31) }}>
            <Icon />
          </View>
        )}

        <App_Text
          title={title}
          style={row_label_styles.beneficiaryTitleStyles}
        />
      </View>

      {right_arrow && (
        <View style={{ width: 26, height: 21 }}>
          <Right_Arrow />
        </View>
      )}
    </View>
  );
};

export default Row_Label;
