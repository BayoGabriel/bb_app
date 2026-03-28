import { app_tab_styles } from '@/styles/components_styles/widget_styles/app_tab_styles';
import { app_tab_type } from '@/types/components_types/shared_types';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

export const App_Tab = ({
  tab_array,
  selection,
  setSelection,
}: app_tab_type) => {
  return (
    <View style={[app_tab_styles.rowCenter, app_tab_styles.container]}>
      {tab_array?.map((item, key) => (
        <View
          key={key}
          style={[
            app_tab_styles.content,
            selection === item?.title ? app_tab_styles.selectedContent : {},
          ]}
        >
          <TouchableOpacity onPress={() => setSelection(item?.title)}>
            <App_Text
              title={item?.content}
              style={[
                app_tab_styles.contentText,
                selection === item?.title
                  ? app_tab_styles.selectedContentText
                  : {},
              ]}
            />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};
