import { Contact_Us } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { app_double_edge } from '@/styles/components_styles/widget_styles/app_double_edge';
import { app_double_edge_props } from '@/types/components_types/widget_type';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const App_Double_Edge = ({
  title,
  onPress,
  icon_arrow = false,
}: app_double_edge_props) => {
  return (
    <TouchableOpacity onPress={onPress} style={app_double_edge.contactRapper}>
      <View style={app_double_edge.rapperState}>
        <View style={app_double_edge.rapperStateImage}>
          <Contact_Us />
        </View>

        <App_Text title={title} style={app_double_edge.rapperStateText} />
      </View>

      {icon_arrow && (
        <Ionicons
          name={'chevron-forward-outline'}
          size={20}
          color={COLORS.steelBlue}
        />
      )}
    </TouchableOpacity>
  );
};

export default App_Double_Edge;
