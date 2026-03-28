import { Business_Icon, Forward_Arrow } from '@/assets';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { create_business_styles } from '@/styles/components_styles/shared_styles/create_business_card_style';
import { create_business_card_props } from '@/types/components_types/widget_type';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

const Create_Business_Card = ({
  title,
  description,
  route,
  button_title = 'Add Now',
}: create_business_card_props) => {
  return (
    <View style={create_business_styles.container}>
      <View style={{ flexDirection: 'column', gap: SIZES.small, width: '70%' }}>
        <Text_And_Loading_Text
          containerStyle={{ gap: 3 }}
          firstText={title}
          secondText={description}
          firstTextStyle={create_business_styles.firstText}
          secondTextStyle={create_business_styles.secondText}
        />

        <Pressable
          onPress={() => router.push(route)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}
        >
          <App_Text
            title={button_title}
            style={{
              fontSize: SIZES.small,
              fontWeight: '500',
              color: COLORS.linkBlue,
            }}
          />
          <View style={{ width: SIZES.small, height: SIZES.small }}>
            <Forward_Arrow color={COLORS.linkBlue} />
          </View>
        </Pressable>
      </View>

      <View style={create_business_styles.icon}>
        <Business_Icon />
      </View>
    </View>
  );
};

export default Create_Business_Card;
