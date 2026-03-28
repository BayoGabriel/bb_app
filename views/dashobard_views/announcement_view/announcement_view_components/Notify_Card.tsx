import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { notify_card_styles } from '@/styles/dashboard_styles/notification_styles/announcement_styles';
import { notify_card_type } from '@/types/components_types/shared_types';
import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';

const Notify_Card = ({
  image,
  title,
  subTitle,
  date,
  onPress,
  viewState,
  read,
}: notify_card_type) => {
  return (
    <View style={notify_card_styles.itemContainer}>
      <View style={{ gap: 5.85 }}>
        <View style={notify_card_styles.leadingContainer}>
          {read ? (
            <Image source={image} style={notify_card_styles.icon} />
          ) : (
            <View style={notify_card_styles.iconWrapper}>
              <Image source={image} style={{ width: '105%', height: '105%' }} />
            </View>
          )}
          <App_Text
            title={title}
            style={
              read ? notify_card_styles.title : notify_card_styles.titleRead
            }
          />
        </View>

        <View style={notify_card_styles.trailingContainer}>
          <App_Text
            title={subTitle}
            style={
              read
                ? notify_card_styles.dateStyle
                : notify_card_styles.dateStyleRead
            }
          />
        </View>
      </View>

      <View style={notify_card_styles.botttomContainer}>
        <App_Text
          title={date}
          style={
            read
              ? notify_card_styles.dateStyle
              : notify_card_styles.dateStyleRead
          }
        />

        <TouchableOpacity
          onPress={onPress}
          style={notify_card_styles.buttonContainer}
        >
          <App_Text title={viewState} style={notify_card_styles.buttonTitle} />
          <AntDesign name="right" size={14} color={COLORS.Primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Notify_Card;
