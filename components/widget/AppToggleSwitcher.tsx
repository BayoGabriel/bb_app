import { app_toggle_switcher_styles } from '@/styles/components_styles/widget_styles/app_toggle_switcher_styles';
import { app_toggle_switcher_type } from '@/types/components_types/widget_type';
import { TouchableOpacity, View } from 'react-native';

const App_Toggle_Switcher = (props: app_toggle_switcher_type) => {
  return (
    <View
      style={
        props.disableMainContainer ? {} : app_toggle_switcher_styles.container
      }
    >
      <TouchableOpacity
        style={[
          app_toggle_switcher_styles.outter,
          props?.isEnabled
            ? app_toggle_switcher_styles.selectSwitcher
            : app_toggle_switcher_styles.nonSelectSwitcher,
        ]}
        activeOpacity={1}
        onPress={props?.toggleSwitch}
      >
        <View style={app_toggle_switcher_styles.inner} />
      </TouchableOpacity>
    </View>
  );
};

export default App_Toggle_Switcher;
