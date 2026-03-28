import { privacy_modal_styles } from '@/styles/components_styles/widget_styles/privacy_modal_styles';
import { document_details_list_props } from '@/types/dashboard_types/payment_collection_skeleton';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import settings from '../../config/settings';
import App_Text from '../ui/Text';

const Document_Details_List: React.FC<document_details_list_props> = ({
  data,
}) => {
  return (
    <View style={privacy_modal_styles.bodyContent_Container}>
      {data?.map((item: any, key: any) => {
        const Icon_Component = item?.icon;

        return (
          <View
            style={privacy_modal_styles.bodyContent_Container_details}
            key={key}
          >
            <View
              style={privacy_modal_styles.bodyContent_Container_details_top}
            >
              {/* <AppText
                title={`${key + 1}.`}
                style={
                  Privacy_Modal_Styles.bodyContent_Container_details_top_indicator
                }
              /> */}
              <View
                style={
                  privacy_modal_styles.bodyContent_Container_details_top_title
                }
              >
                <Icon_Component />

                <App_Text
                  title={`${item.title}:`}
                  style={
                    privacy_modal_styles.bodyContent_Container_details_top_content
                  }
                />
              </View>

              <App_Text
                title={item?.description}
                style={
                  privacy_modal_styles.bodyContent_Container_details_top_content_description
                }
              />
            </View>

            <View
              style={
                privacy_modal_styles.bodyContent_Container_details_bottom_wrapper
              }
            >
              {item.details?.map((detail: any, idx: any) => (
                <View
                  style={
                    privacy_modal_styles.bodyContent_Container_details_bottom
                  }
                  key={idx}
                >
                  <View
                    style={
                      privacy_modal_styles.bodyContent_Container_details_bottom_circle
                    }
                  />

                  <Text
                    style={
                      privacy_modal_styles.bodyContent_Container_details_bottom_content
                    }
                  >
                    <Text
                      style={
                        privacy_modal_styles.bodyContent_Container_details_bottom_content
                      }
                    >
                      {detail.sub}
                    </Text>
                  </Text>
                </View>
              ))}
            </View>

            {item?.image && (
              <View style={privacy_modal_styles.extraction_image}>
                <View style={privacy_modal_styles.extraction_image_content}>
                  <Image
                    source={item?.image_content}
                    style={privacy_modal_styles.extraction_image_content_image}
                  />
                </View>

                <View
                  style={privacy_modal_styles.extraction_image_content_text}
                >
                  <App_Text
                    title={item?.image_content_text}
                    style={
                      privacy_modal_styles.extraction_image_content_text_content
                    }
                  />
                </View>
              </View>
            )}

            {item?.link && (
              <Pressable
                style={{}}
                onPress={async () =>
                  await WebBrowser.openBrowserAsync(
                    `${settings.website_url}/terms`,
                  )
                }
              >
                <App_Text
                  title="[See Boldswitch Terms of Service]"
                  style={[
                    privacy_modal_styles.termStyle,
                    privacy_modal_styles.termStyleLink,
                  ]}
                />
              </Pressable>
            )}
          </View>
        );
      })}
    </View>
  );
};

export default Document_Details_List;
