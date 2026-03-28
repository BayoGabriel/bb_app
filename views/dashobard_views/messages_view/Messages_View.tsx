import get_notification_count_model from '@/api/models/dashboard_model/notification_models/get_notification_count_model';
import { Message_Notification_Icon } from '@/assets';
import App_Bar from '@/components/shared/App_Bar';
import Badge from '@/components/ui/Badge';
import App_Text from '@/components/ui/Text';
import Animation from '@/components/widget/Animation';
import { COLORS } from '@/constants/Colors';
import Notifications from '@/constants/data/notifications/notifications';
import { messages_view_styles } from '@/styles/dashboard_styles/notification_styles/messages_view_styles';
import { router } from 'expo-router';
import {
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

export default function Messages_View() {
  const { height } = useWindowDimensions();

  const { notifications_unread_count, handle_clear_notification }: any =
    get_notification_count_model();

  return (
    <>
      <View style={messages_view_styles.parent}>
        <App_Bar
          leadingIcon={true}
          title="Messages"
          style={messages_view_styles.appAdvStyle}
          trailingIcon={true}
          hideTrailing={false}
          custom={true}
          customView={
            <TouchableOpacity
              onPress={() => {
                if (
                  notifications_unread_count?.transaction_un_reads > 0 ||
                  notifications_unread_count?.announcements_un_read > 0 ||
                  notifications_unread_count?.support_un_read > 0
                ) {
                  handle_clear_notification();
                }
              }}
              style={messages_view_styles.hideIcon}
            >
              <App_Text
                style={messages_view_styles.clearText}
                title={'Clear All'}
              />
            </TouchableOpacity>
          }
        />

        <View style={{ height, backgroundColor: COLORS.white, paddingTop: 20 }}>
          <FlatList
            data={Notifications.messageData}
            style={messages_view_styles.flatContainer}
            contentContainerStyle={messages_view_styles.flatInnerContainer}
            renderItem={({ item }) => (
              <Animation
                Component={
                  <TouchableOpacity
                    style={messages_view_styles.itemContainer}
                    onPress={() => router.push(item.route as any)}
                  >
                    <View style={messages_view_styles.leadingContainer}>
                      <View style={messages_view_styles.icon}>
                        <Message_Notification_Icon />
                      </View>
                      <View style={{ gap: 5 }}>
                        <App_Text
                          title={item.title}
                          style={messages_view_styles.title}
                        />
                        <App_Text
                          title={item.subTitle}
                          style={messages_view_styles.subTitle}
                        />
                      </View>
                    </View>

                    <View style={messages_view_styles.trailingContainer}>
                      {item?.title?.toLowerCase() === 'transaction history' ? (
                        Number(
                          notifications_unread_count?.transaction_un_reads
                        ) <= 0 ? (
                          <View />
                        ) : (
                          <Badge
                            label={
                              notifications_unread_count?.transaction_un_reads
                                ? notifications_unread_count?.transaction_un_reads >
                                  999
                                  ? '10+'
                                  : notifications_unread_count?.transaction_un_reads
                                : 0
                            }
                            style={[messages_view_styles.badge]}
                          />
                        )
                      ) : item?.title?.toLowerCase() === 'announcements' ? (
                        Number(
                          notifications_unread_count?.announcements_un_read
                        ) <= 0 ? (
                          <View />
                        ) : (
                          <Badge
                            label={
                              notifications_unread_count?.announcements_un_read
                                ? notifications_unread_count?.announcements_un_read >
                                  999
                                  ? '10+'
                                  : notifications_unread_count?.announcements_un_read
                                : 0
                            }
                            style={[messages_view_styles.badge]}
                          />
                        )
                      ) : Number(notifications_unread_count?.support_un_read) <=
                        0 ? (
                        <View />
                      ) : (
                        <Badge
                          label={
                            notifications_unread_count?.support_un_read
                              ? notifications_unread_count?.support_un_read >
                                999
                                ? '10+'
                                : notifications_unread_count?.support_un_read
                              : 0
                          }
                          style={[messages_view_styles.badge]}
                        />
                      )}
                      {/* <App_Text
                      title={item?.date}
                      style={messages_view_styles.dateStyle}
                    /> */}
                    </View>
                  </TouchableOpacity>
                }
              />
            )}
          />
        </View>
      </View>
    </>
  );
}
