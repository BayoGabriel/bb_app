import { CBN, NDIC } from '@/assets';
import { COLORS } from '@/constants/Colors';
import global_styles from '@/styles/general_styles/global_style';
import { Image, View } from 'react-native';
import App_Text from '../ui/Text';

export const Render_Central_Bank_And_Ndic_Note = () => {
  return (
    <View style={[global_styles.rowAlignCenter, { zIndex: -1 }]}>
      <Image source={CBN} style={global_styles.Nigeria_Cost} />

      <App_Text
        style={global_styles.descriptionTextSoft}
        title="Licenced by the "
      />

      <App_Text
        style={[global_styles.descriptionText, { color: COLORS.favColor }]}
        title="CBN"
      />

      <App_Text
        style={global_styles.descriptionTextSoft}
        title=" and Insured by"
      />

      <Image source={NDIC} style={global_styles.Central_bank} />
    </View>
  );
};
