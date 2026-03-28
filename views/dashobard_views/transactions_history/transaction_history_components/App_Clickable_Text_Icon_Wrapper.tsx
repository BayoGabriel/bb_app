import { StyleSheet, TouchableOpacity, View } from 'react-native';
import App_Text from '@/components/ui/Text';
import { SIZES } from '@/constants/font_size';
import { COLORS } from '@/constants/Colors';
import { app_cickable_type } from '@/types/components_types/widget_type';

const App_Clickable_Text_Icon_Wrapper = ({
  text,
  Icon,
  containerStyle,
  textStyle,
  iconWrapperStyle,
  onPress,
}: app_cickable_type) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, containerStyle]}
    >
      <App_Text title={text} style={[styles.text, textStyle]} />
      <View style={[styles.iconWrapper, iconWrapperStyle]}>{Icon}</View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  text: {
    fontSize: SIZES.miniSmall,
    color: COLORS.steelBlue,
    lineHeight: 20,
    fontWeight: '500',
  },

  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App_Clickable_Text_Icon_Wrapper;
