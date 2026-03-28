import { FlatList, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { Use_Local_Storage } from "@/hooks/Use_Local_Storage";
import CONSTANT from "@/constants/contants";
import App_Bar from "@/components/shared/App_Bar";
import Notifications from "@/constants/data/notifications/notifications";
import Animation from "@/components/widget/Animation";
import App_Text from "@/components/ui/Text";
import Badge from "@/components/ui/Badge";
import { support_center_styles } from "@/styles/dashboard_styles/notification_styles/support_center_styles";

export default function Support_Center_View() {
  const { getItem: getLiveChatLink } = Use_Local_Storage(
    CONSTANT.LIVE_CHAT_URL
  );

  const openWebsite = async () => {
    const chatUrl = await getLiveChatLink();
    await WebBrowser.openBrowserAsync(chatUrl);
  };

  return (
    <>
      <View style={support_center_styles.parent}>
        <StatusBar style="dark" />

        <App_Bar
          leadingIcon={true}
          title="Support"
          style={support_center_styles.appStyle}
          trailingIcon={true}
          hideTrailing={false}
        />
        <FlatList
          data={Notifications.supportData}
          style={support_center_styles.flatContainer}
          contentContainerStyle={support_center_styles.flatInnerContainer}
          renderItem={({ item }) => (
            <Animation
              Component={
                <TouchableOpacity
                  onPress={() => {
                    if (item?.title?.toLowerCase() === "live chat") {
                      openWebsite();
                    }
                  }}
                  style={support_center_styles.itemContainer}
                >
                  {item.badgeTitle && (
                    <View style={support_center_styles.badgeContainer}>
                      <App_Text
                        title={item.badgeTitle}
                        style={support_center_styles.badgeTitle}
                      />
                    </View>
                  )}

                  <View style={support_center_styles.mainItem}>
                    <View style={support_center_styles.leadingContainer}>
                      <View style={support_center_styles.icon}>{item.icon}</View>
                      <View style={{ gap: 4 }}>
                        <TouchableOpacity
                          onPress={() => Linking.openURL(item.link as any)}
                        >
                          <App_Text title={item.title} style={support_center_styles.title} />
                          <App_Text
                            title={item.subTitle}
                            style={support_center_styles.subTitle}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    {item?.title?.toLowerCase() === "live chat" && (
                      <View style={support_center_styles.trailingContainerChat}>
                        <App_Text
                          title="Chat"
                          style={support_center_styles.trailingContainerTitle}
                        />
                        <Badge label="0" style={support_center_styles.badge} />
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              }
            />
          )}
        />

        <View style={{ paddingHorizontal: 20 }}>
          <View style={support_center_styles.bottomContainer}>
            <App_Text
              title={Notifications.socialMediaData.title}
              style={support_center_styles.subTitle}
            />
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                width: "70%",
                borderRadius: 20,
              }}
            >
              {Notifications.socialMediaData.data.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => Linking.openURL(item.link)}
                >
                  <View>{item.icon}</View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>
    </>
  );
}


